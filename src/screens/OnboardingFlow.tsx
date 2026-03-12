// src/screens/OnboardingFlow.tsx

import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../constants/theme';
import ForgotPasswordScreen from './ForgotPasswordScreen';
import KYCCompletedScreen from './KYCCompletedScreen';
import KYCFailedScreen from './KYCFailedScreen';
import KYCIDVerificationScreen from './KYCIDVerificationScreen';
import KYCIntroScreen from './KYCIntroScreen';
import KYCPersonalInfoScreen from './KYCPersonalInfoScreen';
import KYCUploadDocumentScreen from './KYCUploadDocumentScreen';
import LoginScreen from './LoginScreen';
import NewPasswordScreen from './NewPasswordScreen';
import Onboarding1 from './Onboarding1';
import Onboarding2 from './Onboarding2';
import Onboarding3 from './Onboarding3';
import OTPVerificationScreen from './OTPVerificationScreen';
import PasswordChangedScreen from './PasswordChangedScreen';
import SignUpScreen from './SignUpScreen';
import SplashScreen from './SplashScreen';

import NeighborhoodJoiningA from './NeighborhoodJoiningA';
import NeighborhoodJoiningB from './NeighborhoodJoiningB';
import NeighborhoodJoiningC from './NeighborhoodJoiningC';
import NeighborhoodJoiningD from './NeighborhoodJoiningD';
import NeighborhoodLeavingE from './NeighborhoodLeavingE';
import NeighborhoodLeavingF from './NeighborhoodLeavingF';

// NEW SCREENS
import AdminMembersScreen from './AdminMembersScreen';
import AdminPendingPostsScreen from './AdminPendingPostsScreen';
import ChatScreen from './ChatScreen';
import CreateEventScreen from './CreateEventScreen';
import CreatePostScreen from './CreatePostScreen';
import EditProfileScreen from './EditProfileScreen';
import EventsScreen from './EventsScreen';
import ExploreScreen from './ExploreScreen';
import MessagesListScreen from './MessagesListScreen';
import ModeratorActionsScreen from './ModeratorActionsScreen';
import NotificationsScreen from './NotificationsScreen';
import PostDetailScreen from './PostDetailScreen';
import ProfileScreen from './ProfileScreen';
import RepliesViewScreen from './RepliesViewScreen';
import SettingsScreen from './SettingsScreen';
import ViewingAlertsScreen from './ViewingAlertsScreen';
import ViewingDiscussionsScreen from './ViewingDiscussionsScreen';
import ViewingListingsScreen from './ViewingListingsScreen';

type ScreenType =
  | 'splash'
  | 'onboarding1'
  | 'onboarding2'
  | 'onboarding3'
  | 'signup'
  | 'login'
  | 'forgotPassword'
  | 'otpVerification'
  | 'newPassword'
  | 'passwordChanged'
  | 'kycIntro'
  | 'kycPersonalInfo'
  | 'kycIDVerification'
  | 'kycUploadDocument'
  | 'kycCompleted'
  | 'kycFailed'
  | 'neighborhoodSelection'
  | 'neighborhoodSubList'
  | 'neighborhoodSearch'
  | 'neighborhoodDetail'
  | 'neighborhoodJoined'
  | 'viewingAlerts' // NEW
  | 'viewingListings' // NEW
  | 'viewingDiscussions' // NEW
  | 'createPost' // NEW
  | 'explore' // NEW
  | 'events' // NEW
  | 'createEvent' // NEW
  | 'postDetail' // NEW
  | 'repliesView' // NEW
  | 'messagesList' // NEW
  | 'chat' // NEW
  | 'adminMembers' // NEW
  | 'adminPendingPosts' // NEW
  | 'moderatorActions' // NEW
  | 'settings' // NEW
  | 'profile' // NEW
  | 'editProfile' // NEW
  | 'notifications' // NEW
  | 'mainApp';

const OnboardingFlow: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('splash');
  const [showLeaveModal, setShowLeaveModal] = useState(false);
  const [postType, setPostType] = useState<'discussion' | 'alert' | 'listing'>(
    'discussion'
  );

  // Debug: Log whenever screen changes
  useEffect(() => {
    console.log('Current screen:', currentScreen);
  }, [currentScreen]);

  // Automatically move from splash to onboarding1 after 2 seconds
  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        setCurrentScreen('onboarding1');
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  // Handle navigation to next screen
  const handleNext = () => {
    if (currentScreen === 'onboarding1') {
      setCurrentScreen('onboarding2');
    } else if (currentScreen === 'onboarding2') {
      setCurrentScreen('onboarding3');
    } else if (currentScreen === 'onboarding3') {
      setCurrentScreen('signup');
      console.log('Navigate to signup');
    }
  };

  // Handle skip - go to onboarding3 (last screen with choices)
  const handleSkip = () => {
    setCurrentScreen('onboarding3');
  };

  // Handle login navigation
  const handleLogin = () => {
    setCurrentScreen('login');
    console.log('Navigate to login');
  };

  // Handle login completion
  const handleLoginComplete = () => {
    console.log('Login completed - navigate to KYC');
    setCurrentScreen('kycIntro');
  };

  // Handle forgot password
  const handleForgotPassword = () => {
    setCurrentScreen('forgotPassword');
    console.log('Navigate to forgot password');
  };

  // Handle forgot password continue (OTP sent)
  const handleForgotPasswordContinue = () => {
    console.log('OTP sent, navigate to OTP verification');
    setCurrentScreen('otpVerification');
  };

  // Handle OTP verification complete
  const handleOTPVerified = () => {
    console.log('OTP verified, navigate to new password');
    setCurrentScreen('newPassword');
  };

  // Handle new password set
  const handleNewPasswordSet = () => {
    console.log('New password set, show success');
    setCurrentScreen('passwordChanged');
  };

  // Handle back from forgot password
  const handleBackToLogin = () => {
    setCurrentScreen('login');
  };

  // Navigate to signup from login
  const handleCreateAccount = () => {
    setCurrentScreen('signup');
  };

  // Handle signup completion
  const handleSignUp = () => {
    console.log('Sign up completed - navigate to KYC');
    setCurrentScreen('kycIntro');
  };

  // Handle KYC start
  const handleStartKYC = () => {
    console.log('Starting KYC verification');
    setCurrentScreen('kycPersonalInfo');
  };

  // Handle KYC personal info continue
  const handleKYCPersonalInfoContinue = () => {
    console.log('Personal info submitted');
    setCurrentScreen('kycIDVerification');
  };

  // Handle KYC ID selection
  const handleKYCIDSelected = (idType: string) => {
    console.log('ID type selected:', idType);
    setCurrentScreen('kycUploadDocument');
  };

  // Handle KYC document upload
  const handleKYCDocumentUpload = () => {
    console.log('Document uploaded');
    // Simulate 50/50 chance of success/failure for demo
    const isSuccess = Math.random() > 0.5;
    setCurrentScreen(isSuccess ? 'kycCompleted' : 'kycFailed');
  };

  // Handle KYC upload cancel
  const handleKYCUploadCancel = () => {
    setCurrentScreen('kycIDVerification');
  };

  // Handle KYC completion
  const handleKYCComplete = () => {
    console.log('KYC completed, select neighborhood');
    setCurrentScreen('neighborhoodSelection');
  };

  // Handle neighborhood selection
  const handleNeighborhoodSelected = (neighborhood: any) => {
    console.log('Neighborhood selected:', neighborhood.name);
    setCurrentScreen('neighborhoodSubList');
  };

  // Handle sub-neighborhood join
  const handleSubNeighborhoodJoin = (subNeighborhood: any) => {
    console.log('Joined:', subNeighborhood.name);
    setCurrentScreen('neighborhoodDetail');
  };

  // Handle search result join
  const handleSearchJoin = (neighborhood: any) => {
    console.log('Search join:', neighborhood.name);
    setCurrentScreen('neighborhoodDetail');
  };

  // Handle neighborhood detail join
  const handleNeighborhoodJoin = () => {
    console.log('Neighborhood joined');
    setCurrentScreen('neighborhoodJoined');
  };

  // Handle leave button press
  const handleLeavePress = () => {
    setShowLeaveModal(true);
  };

  // Handle leave confirmation
  const handleLeaveConfirm = () => {
    setShowLeaveModal(false);
    console.log('Left neighborhood');
    setCurrentScreen('neighborhoodSelection');
  };

  // Handle leave cancel
  const handleLeaveCancel = () => {
    setShowLeaveModal(false);
  };

  // Handle KYC retry
  const handleKYCRetry = () => {
    console.log('Retry KYC');
    setCurrentScreen('kycPersonalInfo');
  };

  // Handle KYC skip
  const handleSkipKYC = () => {
    console.log('Skipped KYC - go to main app');
    setCurrentScreen('mainApp');
  };

  // NEW HANDLERS - Tab navigation and post creation

  // Handle tab changes from neighborhood screens
  const handleTabChange = (tab: string) => {
    console.log('Tab changed to:', tab);
    if (tab === 'alerts') {
      setCurrentScreen('viewingAlerts');
    } else if (tab === 'listings') {
      setCurrentScreen('viewingListings');
    } else if (tab === 'discussions') {
      setCurrentScreen('viewingDiscussions');
    } else if (tab === 'about') {
      setCurrentScreen('neighborhoodJoined');
    }
  };

  // Handle create post from FAB
  const handleCreatePost = (
    type: 'discussion' | 'alert' | 'listing' = 'discussion'
  ) => {
    console.log('Create post:', type);
    setPostType(type);
    setCurrentScreen('createPost');
  };

  // Handle post submitted
  const handlePostSubmitted = () => {
    console.log('Post submitted');
    // Go back to previous screen based on post type
    if (postType === 'alert') {
      setCurrentScreen('viewingAlerts');
    } else if (postType === 'listing') {
      setCurrentScreen('viewingListings');
    } else {
      setCurrentScreen('neighborhoodJoined');
    }
  };

  // Render the appropriate screen
  switch (currentScreen) {
    case 'splash':
      return <SplashScreen />;

    case 'onboarding1':
      return <Onboarding1 onNext={handleNext} onSkip={handleSkip} />;

    case 'onboarding2':
      return <Onboarding2 onNext={handleNext} onSkip={handleSkip} />;

    case 'onboarding3':
      return <Onboarding3 onNext={handleNext} onLogin={handleLogin} />;

    case 'signup':
      return (
        <SignUpScreen onSignUp={handleSignUp} onLoginPress={handleLogin} />
      );

    case 'login':
      return (
        <LoginScreen
          onLogin={handleLoginComplete}
          onForgotPassword={handleForgotPassword}
          onCreateAccount={handleCreateAccount}
        />
      );

    case 'forgotPassword':
      return (
        <ForgotPasswordScreen
          onContinue={handleForgotPasswordContinue}
          onBack={handleBackToLogin}
        />
      );

    case 'otpVerification':
      return (
        <OTPVerificationScreen
          onVerify={handleOTPVerified}
          onBack={() => setCurrentScreen('forgotPassword')}
        />
      );

    case 'newPassword':
      return <NewPasswordScreen onContinue={handleNewPasswordSet} />;

    case 'passwordChanged':
      return <PasswordChangedScreen onBackToLogin={handleBackToLogin} />;

    case 'kycIntro':
      return (
        <KYCIntroScreen
          onStartVerification={handleStartKYC}
          onSkipForLater={handleSkipKYC}
        />
      );

    case 'kycPersonalInfo':
      return (
        <KYCPersonalInfoScreen
          onContinue={handleKYCPersonalInfoContinue}
          onSkip={handleSkipKYC}
        />
      );

    case 'kycIDVerification':
      return <KYCIDVerificationScreen onContinue={handleKYCIDSelected} />;

    case 'kycUploadDocument':
      return (
        <KYCUploadDocumentScreen
          onUpload={handleKYCDocumentUpload}
          onCancel={handleKYCUploadCancel}
        />
      );

    case 'kycCompleted':
      return <KYCCompletedScreen onContinue={handleKYCComplete} />;

    case 'kycFailed':
      return <KYCFailedScreen onTryAgain={handleKYCRetry} />;

    case 'neighborhoodSelection':
      return (
        <NeighborhoodJoiningA
          onSelectNeighborhood={handleNeighborhoodSelected}
        />
      );

    case 'neighborhoodSubList':
      return (
        <NeighborhoodJoiningB
          onJoin={handleSubNeighborhoodJoin}
          onBack={() => setCurrentScreen('neighborhoodSelection')}
        />
      );

    case 'neighborhoodSearch':
      return (
        <NeighborhoodJoiningC
          onJoin={handleSearchJoin}
          onBack={() => setCurrentScreen('neighborhoodSelection')}
        />
      );

    case 'neighborhoodDetail':
      return (
        <NeighborhoodJoiningD
          onJoin={handleNeighborhoodJoin}
          onBack={() => setCurrentScreen('neighborhoodSubList')}
        />
      );

    case 'neighborhoodJoined':
      return (
        <>
          <NeighborhoodLeavingE
            onLeave={handleLeavePress}
            onBack={() => setCurrentScreen('mainApp')}
            onTabChange={handleTabChange}
            onAdminPress={() => setCurrentScreen('adminMembers')}
          />
          <NeighborhoodLeavingF
            visible={showLeaveModal}
            onLeave={handleLeaveConfirm}
            onCancel={handleLeaveCancel}
          />
        </>
      );

    // NEW SCREENS
    case 'viewingAlerts':
      return (
        <ViewingAlertsScreen
          onBack={() => setCurrentScreen('neighborhoodJoined')}
          onCreatePost={() => handleCreatePost('alert')}
          onTabChange={handleTabChange}
          onPostPress={() => setCurrentScreen('postDetail')}
        />
      );

    case 'viewingListings':
      return (
        <ViewingListingsScreen
          onBack={() => setCurrentScreen('neighborhoodJoined')}
          onCreatePost={() => handleCreatePost('listing')}
          onTabChange={handleTabChange}
        />
      );

    case 'viewingDiscussions':
      return (
        <ViewingDiscussionsScreen
          onBack={() => setCurrentScreen('neighborhoodJoined')}
          onCreatePost={() => handleCreatePost('discussion')}
          onTabChange={handleTabChange}
          onPostPress={() => setCurrentScreen('postDetail')}
        />
      );

    case 'createPost':
      return (
        <CreatePostScreen
          onBack={() => {
            // Go back to the screen where create was initiated
            if (postType === 'alert') {
              setCurrentScreen('viewingAlerts');
            } else if (postType === 'listing') {
              setCurrentScreen('viewingListings');
            } else {
              setCurrentScreen('neighborhoodJoined');
            }
          }}
          onPost={handlePostSubmitted}
          initialType={postType}
        />
      );

    case 'explore':
      return <ExploreScreen />;

    case 'events':
      return <EventsScreen />;

    case 'createEvent':
      return (
        <CreateEventScreen
          onBack={() => setCurrentScreen('events')}
          onCreate={() => {
            console.log('Event created');
            setCurrentScreen('events');
          }}
        />
      );

    case 'postDetail':
      return (
        <PostDetailScreen
          onBack={() => {
            // Go back to previous screen
            setCurrentScreen('viewingDiscussions');
          }}
          onViewReplies={() => setCurrentScreen('repliesView')}
        />
      );

    case 'repliesView':
      return (
        <RepliesViewScreen onClose={() => setCurrentScreen('postDetail')} />
      );

    case 'messagesList':
      return (
        <MessagesListScreen
          onChatPress={() => setCurrentScreen('chat')}
          onNewMessage={() => setCurrentScreen('chat')}
        />
      );

    case 'chat':
      return <ChatScreen onBack={() => setCurrentScreen('messagesList')} />;

    case 'adminMembers':
      return (
        <AdminMembersScreen
          onBack={() => setCurrentScreen('neighborhoodJoined')}
          onMemberPress={() => setCurrentScreen('moderatorActions')}
        />
      );

    case 'adminPendingPosts':
      return (
        <AdminPendingPostsScreen
          onBack={() => setCurrentScreen('neighborhoodJoined')}
        />
      );

    case 'moderatorActions':
      return (
        <ModeratorActionsScreen
          onClose={() => setCurrentScreen('adminMembers')}
          onAction={action => {
            if (action === 'message') setCurrentScreen('chat');
            else setCurrentScreen('adminMembers');
          }}
        />
      );

    case 'settings':
      return (
        <SettingsScreen
          onBack={() => setCurrentScreen('mainApp')}
          onProfilePress={() => setCurrentScreen('profile')}
          onChangePasswordPress={() => setCurrentScreen('newPassword')}
          onLogout={() => setCurrentScreen('login')}
        />
      );

    case 'profile':
      return (
        <ProfileScreen
          onBack={() => setCurrentScreen('settings')}
          onEditProfile={() => setCurrentScreen('editProfile')}
        />
      );

    case 'editProfile':
      return (
        <EditProfileScreen
          onBack={() => setCurrentScreen('profile')}
          onSave={() => setCurrentScreen('profile')}
        />
      );

    case 'notifications':
      return (
        <NotificationsScreen
          onBack={() => setCurrentScreen('mainApp')}
          onNotificationPress={id => {
            // Navigate based on notification type
            setCurrentScreen('postDetail');
          }}
        />
      );

    case 'mainApp':
      return (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: COLORS.background,
            padding: 20,
          }}
        >
          <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 30 }}>
            Main App Navigation
          </Text>

          <TouchableOpacity
            style={{
              padding: 16,
              backgroundColor: COLORS.text,
              borderRadius: 8,
              marginBottom: 12,
              width: '80%',
            }}
            onPress={() => setCurrentScreen('settings')}
          >
            <Text
              style={{
                color: COLORS.background,
                fontSize: 16,
                textAlign: 'center',
                fontWeight: '600',
              }}
            >
              ⚙️ Settings
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              padding: 16,
              backgroundColor: COLORS.text,
              borderRadius: 8,
              marginBottom: 12,
              width: '80%',
            }}
            onPress={() => setCurrentScreen('notifications')}
          >
            <Text
              style={{
                color: COLORS.background,
                fontSize: 16,
                textAlign: 'center',
                fontWeight: '600',
              }}
            >
              🔔 Notifications
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              padding: 16,
              backgroundColor: COLORS.text,
              borderRadius: 8,
              marginBottom: 12,
              width: '80%',
            }}
            onPress={() => setCurrentScreen('explore')}
          >
            <Text
              style={{
                color: COLORS.background,
                fontSize: 16,
                textAlign: 'center',
                fontWeight: '600',
              }}
            >
              🔍 Explore
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              padding: 16,
              backgroundColor: COLORS.text,
              borderRadius: 8,
              marginBottom: 12,
              width: '80%',
            }}
            onPress={() => setCurrentScreen('events')}
          >
            <Text
              style={{
                color: COLORS.background,
                fontSize: 16,
                textAlign: 'center',
                fontWeight: '600',
              }}
            >
              📅 Events
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              padding: 16,
              backgroundColor: COLORS.text,
              borderRadius: 8,
              marginBottom: 12,
              width: '80%',
            }}
            onPress={() => setCurrentScreen('messagesList')}
          >
            <Text
              style={{
                color: COLORS.background,
                fontSize: 16,
                textAlign: 'center',
                fontWeight: '600',
              }}
            >
              💬 Messages
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              padding: 16,
              backgroundColor: COLORS.text,
              borderRadius: 8,
              marginBottom: 12,
              width: '80%',
            }}
            onPress={() => setCurrentScreen('neighborhoodJoined')}
          >
            <Text
              style={{
                color: COLORS.background,
                fontSize: 16,
                textAlign: 'center',
                fontWeight: '600',
              }}
            >
              🏘️ My Neighborhood
            </Text>
          </TouchableOpacity>
        </View>
      );

    default:
      return <SplashScreen />;
  }
};

export default OnboardingFlow;
