import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,
  Platform,
  StatusBar,
} from 'react-native';
import { ChefHat, Heart, Search, ArrowRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  withSequence,
  withTiming,
  interpolate,
  FadeInUp,
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen() {
  const router = useRouter();
  
  // Animation values
  const logoScale = useSharedValue(0);
  const logoRotation = useSharedValue(0);
  const titleOpacity = useSharedValue(0);
  const titleTranslateY = useSharedValue(50);
  const subtitleOpacity = useSharedValue(0);
  const subtitleTranslateY = useSharedValue(30);
  const featuresOpacity = useSharedValue(0);
  const featuresTranslateY = useSharedValue(40);
  const buttonScale = useSharedValue(0);
  const buttonOpacity = useSharedValue(0);

  useEffect(() => {
    // Start animations sequence
    logoScale.value = withDelay(300, withSpring(1, { damping: 15, stiffness: 150 }));
    logoRotation.value = withDelay(300, withSpring(360, { damping: 20, stiffness: 100 }));
    
    titleOpacity.value = withDelay(800, withTiming(1, { duration: 600 }));
    titleTranslateY.value = withDelay(800, withSpring(0, { damping: 15, stiffness: 150 }));
    
    subtitleOpacity.value = withDelay(1200, withTiming(1, { duration: 600 }));
    subtitleTranslateY.value = withDelay(1200, withSpring(0, { damping: 15, stiffness: 150 }));
    
    featuresOpacity.value = withDelay(1600, withTiming(1, { duration: 600 }));
    featuresTranslateY.value = withDelay(1600, withSpring(0, { damping: 15, stiffness: 150 }));
    
    buttonScale.value = withDelay(2000, withSpring(1, { damping: 15, stiffness: 150 }));
    buttonOpacity.value = withDelay(2000, withTiming(1, { duration: 600 }));
  }, []);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: logoScale.value },
      { rotate: `${logoRotation.value}deg` },
    ],
  }));

  const titleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
    transform: [{ translateY: titleTranslateY.value }],
  }));

  const subtitleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: subtitleOpacity.value,
    transform: [{ translateY: subtitleTranslateY.value }],
  }));

  const featuresAnimatedStyle = useAnimatedStyle(() => ({
    opacity: featuresOpacity.value,
    transform: [{ translateY: featuresTranslateY.value }],
  }));

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    opacity: buttonOpacity.value,
    transform: [{ scale: buttonScale.value }],
  }));

  const handleGetStarted = () => {
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#FF8C00" />
      
      {/* Background Gradient */}
      <View style={styles.backgroundGradient} />
      
      {/* Decorative Elements */}
      <View style={styles.decorativeCircle1} />
      <View style={styles.decorativeCircle2} />
      <View style={styles.decorativeCircle3} />
      
      <View style={styles.content}>
        {/* Logo Section */}
        <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
          <View style={styles.logoBackground}>
            <ChefHat size={Math.min(80, width * 0.2)} color="#FFFFFF" />
          </View>
        </Animated.View>

        {/* Title */}
        <Animated.View style={titleAnimatedStyle}>
          <Text style={styles.title}>كتاب الوصفات</Text>
        </Animated.View>

        {/* Subtitle */}
        <Animated.View style={subtitleAnimatedStyle}>
          <Text style={styles.subtitle}>
            اكتشف عالم الطبخ مع مجموعة رائعة من الوصفات{'\n'}
            العربية الأصيلة والشهية
          </Text>
        </Animated.View>

        {/* Features */}
        <Animated.View style={[styles.featuresContainer, featuresAnimatedStyle]}>
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Search size={24} color="#FF8C00" />
            </View>
            <Text style={styles.featureText}>بحث سهل وسريع</Text>
          </View>
          
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Heart size={24} color="#DC143C" />
            </View>
            <Text style={styles.featureText}>حفظ المفضلات</Text>
          </View>
          
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <ChefHat size={24} color="#228B22" />
            </View>
            <Text style={styles.featureText}>وصفات متنوعة</Text>
          </View>
        </Animated.View>

        {/* Get Started Button */}
        <Animated.View style={[styles.buttonContainer, buttonAnimatedStyle]}>
          <TouchableOpacity style={styles.getStartedButton} onPress={handleGetStarted}>
            <Text style={styles.buttonText}>ابدأ الآن</Text>
            <ArrowRight size={24} color="#FFFFFF" style={styles.buttonIcon} />
          </TouchableOpacity>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FF8C00',
  },
  backgroundGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'linear-gradient(135deg, #FF8C00 0%, #FFA500 50%, #FF7F50 100%)',
  },
  decorativeCircle1: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: Math.min(200, width * 0.5),
    height: Math.min(200, width * 0.5),
    borderRadius: Math.min(100, width * 0.25),
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  decorativeCircle2: {
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: Math.min(150, width * 0.4),
    height: Math.min(150, width * 0.4),
    borderRadius: Math.min(75, width * 0.2),
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  decorativeCircle3: {
    position: 'absolute',
    top: height * 0.3,
    right: -20,
    width: Math.min(100, width * 0.25),
    height: Math.min(100, width * 0.25),
    borderRadius: Math.min(50, width * 0.125),
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Math.max(30, width * 0.08),
  },
  logoContainer: {
    marginBottom: Math.max(40, height * 0.05),
  },
  logoBackground: {
    width: Math.min(160, width * 0.4),
    height: Math.min(160, width * 0.4),
    borderRadius: Math.min(80, width * 0.2),
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 15,
  },
  title: {
    fontSize: Math.min(42, width * 0.11),
    fontFamily: 'Almarai-Bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: Math.max(20, height * 0.025),
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: Math.min(18, width * 0.045),
    fontFamily: 'Tajawal-Regular',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: Math.min(28, width * 0.07),
    marginBottom: Math.max(50, height * 0.06),
    opacity: 0.95,
  },
  featuresContainer: {
    width: '100%',
    marginBottom: Math.max(60, height * 0.08),
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingVertical: Math.max(18, height * 0.022),
    paddingHorizontal: Math.max(25, width * 0.06),
    borderRadius: 20,
    marginBottom: Math.max(15, height * 0.018),
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  featureIcon: {
    width: Math.max(50, width * 0.12),
    height: Math.max(50, width * 0.12),
    borderRadius: Math.max(25, width * 0.06),
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: Math.max(15, width * 0.04),
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  featureText: {
    fontSize: Math.min(18, width * 0.045),
    fontFamily: 'Almarai-Bold',
    color: '#FFFFFF',
    flex: 1,
    textAlign: 'right',
  },
  buttonContainer: {
    width: '100%',
  },
  getStartedButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: Math.max(18, height * 0.022),
    paddingHorizontal: Math.max(40, width * 0.1),
    borderRadius: 30,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  buttonText: {
    fontSize: Math.min(22, width * 0.055),
    fontFamily: 'Almarai-Bold',
    color: '#FF8C00',
    marginRight: Math.max(10, width * 0.025),
  },
  buttonIcon: {
    transform: [{ scaleX: -1 }], // Flip for RTL
  },
  visitsContainer: {
  marginTop: 20,
  alignItems: "center",
},
visitsText: {
  fontSize: 16,
  color: "#fff",
  opacity: 0.9,
  fontFamily: "Tajawal-Bold",
},

});
