import React, { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import LandingPage from './components/LandingPage';
import AuthScreen from './components/AuthScreen';
import Layout from './components/Layout';
import HomePage from './components/HomePage';
import GalleryPage from './components/GalleryPage';
import ReviewsPage from './components/ReviewsPage';
import ProfilePage from './components/ProfilePage';
import ArtworkDescription from './components/ArtworkDescription';
import WorkTypeSelection from './components/WorkTypeSelection';
import AddressPage from './components/AddressPage';
import TermsConditions from './components/TermsConditions';
import PaymentPage from './components/PaymentPage';
import ConfirmationPage from './components/ConfirmationPage';
import OrderTracking from './components/OrderTracking';
import AdminDashboard from './components/AdminDashboard';
import { User } from '@supabase/supabase-js';
import { Toaster } from 'sonner@2.0.3';
import { isAdminEmail } from './utils/auth';

type Screen = 'landing' | 'auth' | 'home' | 'gallery' | 'reviews' | 'profile' | 'artwork-description' | 'work-type' | 'address' | 'terms' | 'payment' | 'confirmation' | 'order-tracking' | 'admin';

interface PaintingRequest {
  id?: string;
  description: string;
  referenceImage?: string;
  workType: string;
  price: number;
  address: {
    street: string;
    city: string;
    state: string;
    pincode: string;
    fullAddress: string;
  };
  deliveryFee: number;
  status: 'pending' | 'accepted' | 'rejected' | 'in-progress' | 'completed';
  userId: string;
  rejectionReason?: string;
  createdAt?: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [paintingRequest, setPaintingRequest] = useState<PaintingRequest>({
    description: '',
    workType: '',
    price: 0,
    address: {
      street: '',
      city: '',
      state: '',
      pincode: '',
      fullAddress: ''
    },
    deliveryFee: 50,
    status: 'pending',
    userId: ''
  });

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      const admin = isAdminEmail(currentUser?.email ?? null);
      setIsAdmin(admin);
      if (currentUser) {
        if (admin) {
          setCurrentScreen('admin');
        } else if (currentScreen === 'landing') {
          setCurrentScreen('home');
        }
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      const admin = isAdminEmail(currentUser?.email ?? null);
      setIsAdmin(admin);
      if (currentUser) {
        if (admin) {
          setCurrentScreen('admin');
        } else if (currentScreen === 'landing' || currentScreen === 'auth') {
          setCurrentScreen('home');
        }
      } else {
        setIsAdmin(false);
      }
    });

    return () => subscription.unsubscribe();
  }, [currentScreen]);

  // Admin status is determined by email list (see utils/auth)

  const navigateToScreen = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const updatePaintingRequest = (updates: Partial<PaintingRequest>) => {
    setPaintingRequest(prev => ({ ...prev, ...updates }));
  };

  const handlePaymentSuccess = async () => {
    if (!user) return;

    const requestData = {
      user_id: user.id,
      description: paintingRequest.description,
      reference_image: paintingRequest.referenceImage,
      work_type: paintingRequest.workType,
      price: paintingRequest.price,
      delivery_fee: paintingRequest.deliveryFee,
      address: paintingRequest.address.fullAddress,
      status: 'pending' as const,
      tracking_stage: 'order_placed' as const
    };

    const { error } = await supabase
      .from('painting_requests')
      .insert([requestData]);

    if (!error) {
      setCurrentScreen('confirmation');
    }
  };

  const handleLogout = () => {
    supabase.auth.signOut();
    navigateToScreen('landing');
  };

  const renderCurrentScreen = () => {
    // Screens that don't use the layout
    if (currentScreen === 'landing') {
      return <LandingPage onGetStarted={() => navigateToScreen('auth')} />;
    }
    
    if (currentScreen === 'auth') {
      return (
        <AuthScreen
          onAuthSuccess={() => {
            // Navigation handled by auth state listener to ensure correct admin redirect
            if (!isAdmin) navigateToScreen('home');
          }}
          onBack={() => navigateToScreen('landing')}
        />
      );
    }

    if (currentScreen === 'admin') {
      return (
        <AdminDashboard
          onLogout={handleLogout}
        />
      );
    }

    if (currentScreen === 'confirmation') {
      return (
        <ConfirmationPage
          onGoHome={() => navigateToScreen('home')}
        />
      );
    }

    // Screens that use the layout
    const renderLayoutContent = () => {
      switch (currentScreen) {
        case 'home':
          return (
            <HomePage
              onOrderPainting={() => navigateToScreen('order-tracking')}
              onLogout={handleLogout}
              userName={user?.user_metadata?.name}
            />
          );
        case 'gallery':
          return <GalleryPage />;
        case 'reviews':
          return <ReviewsPage />;
        case 'profile':
          return (
            <ProfilePage
              userName={user?.user_metadata?.name}
              onLogout={handleLogout}
            />
          );
        case 'artwork-description':
          return (
            <ArtworkDescription
              description={paintingRequest.description}
              referenceImage={paintingRequest.referenceImage}
              onUpdate={updatePaintingRequest}
              onNext={() => navigateToScreen('work-type')}
              onBack={() => navigateToScreen('home')}
            />
          );
        case 'work-type':
          return (
            <WorkTypeSelection
              selectedType={paintingRequest.workType}
              onSelect={(workType, price) => {
                updatePaintingRequest({ workType, price });
                navigateToScreen('address');
              }}
              onBack={() => navigateToScreen('artwork-description')}
            />
          );
        case 'address':
          return (
            <AddressPage
              address={paintingRequest.address}
              deliveryFee={paintingRequest.deliveryFee}
              onUpdate={(address, deliveryFee) => {
                updatePaintingRequest({ address, deliveryFee });
              }}
              onNext={() => navigateToScreen('terms')}
              onBack={() => navigateToScreen('work-type')}
            />
          );
        case 'order-tracking':
          return (
            <OrderTracking
              userId={user?.id || ''}
              onBack={() => navigateToScreen('home')}
              onNewOrder={() => navigateToScreen('artwork-description')}
            />
          );
        case 'terms':
          return (
            <TermsConditions
              onAccept={() => navigateToScreen('payment')}
              onBack={() => navigateToScreen('address')}
            />
          );
        case 'payment':
          return (
            <PaymentPage
              price={paintingRequest.price + paintingRequest.deliveryFee}
              paintingPrice={paintingRequest.price}
              deliveryFee={paintingRequest.deliveryFee}
              onPaymentSuccess={handlePaymentSuccess}
              onBack={() => navigateToScreen('terms')}
            />
          );
        default:
          return (
            <HomePage
              onOrderPainting={() => navigateToScreen('artwork-description')}
              onLogout={handleLogout}
              userName={user?.user_metadata?.name}
            />
          );
      }
    };

    return (
      <Layout
        currentPage={currentScreen}
        onNavigate={navigateToScreen}
        userName={user?.user_metadata?.name}
      >
        {renderLayoutContent()}
      </Layout>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      {renderCurrentScreen()}
      <Toaster position="top-center" richColors />
    </div>
  );
}
