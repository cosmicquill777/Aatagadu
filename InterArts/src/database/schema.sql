-- Create painting_requests table
CREATE TABLE IF NOT EXISTS painting_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  reference_image TEXT,
  work_type VARCHAR(50) NOT NULL,
  price INTEGER NOT NULL,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected', 'in-progress', 'completed')),
  rejection_reason TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create admins table
CREATE TABLE IF NOT EXISTS admins (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_painting_requests_user_id ON painting_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_painting_requests_status ON painting_requests(status);
CREATE INDEX IF NOT EXISTS idx_painting_requests_created_at ON painting_requests(created_at);
CREATE INDEX IF NOT EXISTS idx_admins_user_id ON admins(user_id);

-- Enable Row Level Security (RLS)
ALTER TABLE painting_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;

-- Create policies for painting_requests
CREATE POLICY "Users can view their own requests" ON painting_requests
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own requests" ON painting_requests
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all requests" ON painting_requests
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM admins 
      WHERE admins.user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can update all requests" ON painting_requests
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM admins 
      WHERE admins.user_id = auth.uid()
    )
  );

-- Create policies for admins
CREATE POLICY "Admins can view admin records" ON admins
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM admins 
      WHERE admins.user_id = auth.uid()
    )
  );

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for painting_requests
CREATE TRIGGER update_painting_requests_updated_at 
  BEFORE UPDATE ON painting_requests 
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();

-- Insert some sample admin users (replace with actual user IDs after signup)
-- You'll need to replace these UUIDs with actual user IDs from your auth.users table
-- INSERT INTO admins (user_id, name) VALUES
--   ('00000000-0000-0000-0000-000000000001', 'Admin One'),
--   ('00000000-0000-0000-0000-000000000002', 'Admin Two'),
--   ('00000000-0000-0000-0000-000000000003', 'Admin Three'),
--   ('00000000-0000-0000-0000-000000000004', 'Admin Four');

-- Note: To add admin users, first create user accounts through the app,
-- then insert their user_id from auth.users table into the admins table.