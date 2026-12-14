
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  SafeAreaView,
} from 'react-native';


export default function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');

  const [screen, setScreen] = useState('welcome');
  const [selectedTopic, setSelectedTopic] = useState(null);

  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [message, setMessage] = useState('');

  // Login validation
  const handleLogin = () => {
    setUsernameError('');
    setPasswordError('');
    setMessage('');

    let valid = true;

    if (!username.trim()) {
      setUsernameError('Please enter your Hero Name!');
      valid = false;
    }

    if (!password.trim()) {
      setPasswordError('Please enter your Secret Code!');
      valid = false;
    }

    if (!valid) return;

    // Demo login details
    if (
      username.trim().toLowerCase() === 'admin' &&
      password === 'test'
    ) {
      setScreen('ozzieIntro');
    } else {
      setPasswordError(
        'Oops! Your Hero Name or Secret Code is incorrect.'
      );
    }
  };

  // Password reset
  const handleReset = () => {
    setEmailError('');
    setMessage('');

    if (!email.trim()) {
      setEmailError('Please enter your email address!');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setEmailError('Please enter a valid email address!');
      return;
    }

    setMessage('Your reset request has been submitted!');
    setEmail('');
  };

  // Logout
  const handleLogout = () => {

    setUsername('');
    setPassword('');
    setEmail('');
    setSelectedTopic(null);

    setUsernameError('');
    setPasswordError('');
    setEmailError('');
    setMessage('');

    setScreen('welcome');
  };

  // Continue after Ozzie's introduction
  const continueToLearning = () => {
    setScreen('learningHub');
  };

  // Open a learning topic
  const openTopic = (topic) => {
    setSelectedTopic(topic);
    setScreen('topic');
  };

  // Reusable button
  const PrimaryButton = ({ title, onPress, disabled = false }) => (
    <TouchableOpacity
      style={[
        styles.primaryButton,
        disabled && styles.disabledButton,
      ]}
      onPress={onPress}
      activeOpacity={0.82}
      disabled={disabled}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );

  // Learning topics
  const topics = [
    {
      id: 'ponds',
      title: 'Ponds',
      subtitle: 'Discover pond safety',
      emoji: '🦆',
      color: '#DDF3E5',
    },
    {
      id: 'rivers',
      title: 'Rivers',
      subtitle: 'Learn about flowing water',
      emoji: '🌊',
      color: '#DDEEFF',
    },
    {
      id: 'lakes',
      title: 'Lakes',
      subtitle: 'Explore lake safety',
      emoji: '⛵',
      color: '#E7E5FF',
    },
    {
      id: 'sea',
      title: 'The Sea',
      subtitle: 'Be safe at the seaside',
      emoji: '🏖️',
      color: '#FFE8F1',
    },
  ];

  return (
    <ImageBackground
      source={require('./assets/background.png')}
      resizeMode="cover"
      style={styles.background}
    >
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          style={styles.keyboard}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={styles.logo}>💧</Text>
            <Text style={styles.appTitle}>AQUA HEROES</Text>

            {/* WELCOME SCREEN */}

            {screen === 'welcome' && (
              <>
                <Image
                  source={require('./assets/ozzie.png')}
                  style={styles.ozzieImage}
                />

                <Text style={styles.heading}>
                  Hello,{'\n'}Aqua Hero!
                </Text>

                <Text style={styles.description}>
                  I'm Ozzie! Let's learn how we can stay
                  safe near or in water.
                </Text>

                <View style={styles.tipBox}>
                  <Text style={styles.tipText}>
                    🤝 Always stay with a grown-up near water.
                  </Text>
                </View>

                <PrimaryButton
                  title="Let's Learn!  →"
                  onPress={() => setScreen('login')}
                />

                <Text style={styles.footer}>
                  🔒 For grown-ups
                </Text>
              </>
            )}

            {/* LOGIN SCREEN */}

            {screen === 'login' && (
              <>
                <Image
                  source={require('./assets/ozzie.png')}
                  style={styles.smallOzzie}
                />

                <Text style={styles.heading}>
                  Welcome Back!
                </Text>

                <Text style={styles.description}>
                  Enter your details to start your
                  Aqua Heroes adventure!
                </Text>

                <View style={styles.form}>
                  <Text style={styles.label}>Hero Name</Text>

                  <TextInput
                    style={styles.input}
                    placeholder="Enter your Hero Name"
                    placeholderTextColor="#8795A8"
                    value={username}
                    onChangeText={(value) => {
                      setUsername(value);
                      setUsernameError('');
                    }}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />

                  {!!usernameError && (
                    <Text style={styles.error}>
                      {usernameError}
                    </Text>
                  )}

                  <Text style={styles.label}>Secret Code</Text>

                  <TextInput
                    style={styles.input}
                    placeholder="Enter your Secret Code"
                    placeholderTextColor="#8795A8"
                    secureTextEntry
                    value={password}
                    onChangeText={(value) => {
                      setPassword(value);
                      setPasswordError('');
                    }}
                    onSubmitEditing={handleLogin}
                  />

                  {!!passwordError && (
                    <Text style={styles.error}>
                      {passwordError}
                    </Text>
                  )}

                  <PrimaryButton
                    title="Start Learning!  →"
                    onPress={handleLogin}
                  />

                  <TouchableOpacity
                    onPress={() => {
                      setEmail('');
                      setEmailError('');
                      setMessage('');
                      setScreen('reset');
                    }}
                  >
                    <Text style={styles.link}>
                      Forgot Password?
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => setScreen('welcome')}
                  >
                    <Text style={styles.backLink}>
                      ← Go Back
                    </Text>
                  </TouchableOpacity>
                </View>
              </>
            )}

            {/* PASSWORD RESET SCREEN */}

            {screen === 'reset' && (
              <>
                <Image
                  source={require('./assets/ozzie.png')}
                  style={styles.smallOzzie}
                />

                <Text style={styles.heading}>
                  Forgot Your Code?
                </Text>

                <Text style={styles.description}>
                  Don't worry! Enter your email address
                  to request a reset.
                </Text>

                <View style={styles.form}>
                  <Text style={styles.label}>
                    Email Address
                  </Text>

                  <TextInput
                    style={styles.input}
                    placeholder="Enter your email"
                    placeholderTextColor="#8795A8"
                    value={email}
                    onChangeText={(value) => {
                      setEmail(value);
                      setEmailError('');
                      setMessage('');
                    }}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />

                  {!!emailError && (
                    <Text style={styles.error}>
                      {emailError}
                    </Text>
                  )}

                  {!!message && (
                    <Text style={styles.success}>
                      {message}
                    </Text>
                  )}

                  <PrimaryButton
                    title="Send Reset Request"
                    onPress={handleReset}
                  />

                  <TouchableOpacity
                    onPress={() => {
                      setScreen('login');
                      setEmailError('');
                      setMessage('');
                    }}
                  >
                    <Text style={styles.link}>
                      Back to Login
                    </Text>
                  </TouchableOpacity>
                </View>
              </>
            )}

            {/* OZZIE INTRODUCTION SCREEN */}

            {screen === 'ozzieIntro' && (
              <>
                <Image
                  source={require('./assets/ozzie.png')}
                  style={styles.ozzieImage}
                />

                <Text style={styles.heading}>
                  Hi, I'm Ozzie!
                </Text>

                <Text style={styles.description}>
                  I'm so excited you're here!
                  Let's become Aqua Heroes together!
                </Text>

                <View style={styles.tipBox}>
                  <Text style={styles.tipText}>
                    I'm here to help you become an Aqua Hero.
                    Together, we'll explore ponds, rivers, lakes
                    and the sea, and learn how to stay safe.
                  </Text>
                </View>

                <View style={styles.tipBox}>
                  <Text style={styles.tipText}>
                    🦦 Are you ready to explore with me?
                  </Text>
                </View>

                <PrimaryButton
                  title="Continue!  →"
                  onPress={continueToLearning}
                />

                <Text style={styles.footer}>
                  Let's explore safely together!
                </Text>
              </>
            )}

            {/* MAIN LEARNING HUB */}

            {screen === 'learningHub' && (
              <>
                <Image
                  source={require('./assets/ozzie.png')}
                  style={styles.smallOzzie}
                />

                <Text style={styles.heading}>
                  Let's Explore!
                </Text>

                <Text style={styles.description}>
                  Choose somewhere to explore with Ozzie.
                  We'll learn how to stay safe around
                  different places with water.
                </Text>

                <View style={styles.topicGrid}>
                  {topics.map((topic) => (
                    <TouchableOpacity
                      key={topic.id}
                      style={[
                        styles.topicCard,
                        { backgroundColor: topic.color },
                      ]}
                      onPress={() => openTopic(topic)}
                      activeOpacity={0.82}
                    >
                      <Text style={styles.topicEmoji}>
                        {topic.emoji}
                      </Text>

                      <Text style={styles.topicTitle}>
                        {topic.title}
                      </Text>

                      <Text style={styles.topicSubtitle}>
                        {topic.subtitle}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                <View style={styles.tipBox}>
                  <Text style={styles.tipText}>
                    ⭐ Remember: always stay with a
                    grown-up near water.
                  </Text>
                </View>

                <TouchableOpacity onPress={handleLogout}>
                  <Text style={styles.link}>Log Out</Text>
                </TouchableOpacity>
              </>
            )}

            {/* INDIVIDUAL TOPIC SCREEN */}

            {screen === 'topic' && selectedTopic && (
              <>
                <Image
                  source={require('./assets/ozzie.png')}
                  style={styles.smallOzzie}
                />

                <Text style={styles.heading}>
                  Let's explore {selectedTopic.title}!
                </Text>

                <Text style={styles.description}>
                  {selectedTopic.subtitle}. Ozzie will
                  help you learn important ways to
                  stay safe.
                </Text>

                <View style={styles.tipBox}>
                  <Text style={styles.tipText}>
                    🤝 Always stay with a grown-up near
                    water. Never enter the water to try
                    to rescue someone.
                  </Text>
                </View>

                <Text style={styles.comingSoon}>
                  More {selectedTopic.title} activities
                  are coming soon!
                </Text>

                <PrimaryButton
                  title="Back to Adventures"
                  onPress={() => setScreen('learningHub')}
                />

                <TouchableOpacity onPress={handleLogout}>
                  <Text style={styles.link}>Log Out</Text>
                </TouchableOpacity>
              </>
            )}

          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#F7DCEB',
  },

  safeArea: {
    flex: 1,
  },

  keyboard: {
    flex: 1,
  },

  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 25,
  },

  logo: {
    fontSize: 35,
    marginBottom: 0,
  },

  appTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: '#344B68',
    letterSpacing: 1,
    marginBottom: 12,
  },

  ozzieImage: {
    width: '100%',
    maxWidth: 330,
    height: 255,
    resizeMode: 'contain',
    marginBottom: 8,
  },

  smallOzzie: {
    width: '100%',
    maxWidth: 230,
    height: 175,
    resizeMode: 'contain',
    marginBottom: 8,
  },

  heading: {
    fontSize: 32,
    fontWeight: '900',
    color: '#394D68',
    textAlign: 'center',
    marginBottom: 12,
  },

  description: {
    fontSize: 16,
    color: '#63758C',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 22,
    paddingHorizontal: 8,
  },

  tipBox: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.58)',
    borderRadius: 18,
    padding: 17,
    marginBottom: 20,
  },

  tipText: {
    color: '#405675',
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 23,
    textAlign: 'center',
  },

  form: {
    width: '100%',
  },

  label: {
    color: '#405675',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 7,
    marginLeft: 5,
  },

  input: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#D4E9F8',
    fontSize: 16,
    color: '#344B68',
  },

  error: {
    color: '#C03958',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 12,
    marginLeft: 5,
  },

  success: {
    color: '#287C52',
    fontWeight: '700',
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 12,
  },

  primaryButton: {
    width: '100%',
    backgroundColor: '#F6AFCF',
    paddingVertical: 18,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    elevation: 2,
  },

  disabledButton: {
    opacity: 0.55,
  },

  buttonText: {
    color: '#394D68',
    fontSize: 19,
    fontWeight: '900',
  },

  link: {
    marginTop: 19,
    color: '#477EAC',
    fontWeight: '800',
    fontSize: 15,
    textAlign: 'center',
  },

  backLink: {
    marginTop: 16,
    color: '#64758B',
    fontWeight: '700',
    textAlign: 'center',
  },

  footer: {
    color: '#64758B',
    marginTop: 23,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },


  topicGrid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  topicCard: {
    width: '48%',
    minHeight: 145,
    borderRadius: 22,
    padding: 14,
    marginBottom: 13,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.8)',
  },

  topicEmoji: {
    fontSize: 38,
    marginBottom: 7,
  },

  topicTitle: {
    color: '#394D68',
    fontSize: 18,
    fontWeight: '900',
    textAlign: 'center',
  },

  topicSubtitle: {
    color: '#63758C',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 5,
  },

  comingSoon: {
    color: '#477EAC',
    fontSize: 15,
    fontWeight: '800',
    textAlign: 'center',
    marginVertical: 12,
  },
});
