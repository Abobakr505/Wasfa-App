import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,
  Platform,
  StatusBar,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Clock, Users, Heart, Star, ChefHat } from 'lucide-react-native';
import { recipes } from '@/data/recipes';
import { FavoriteButton } from '@/components/FavoriteButton';
import { useFavorites } from '@/hooks/useFavorites';
import Animated, { 
  FadeInDown, 
  FadeInUp, 
  FadeInLeft, 
  FadeInRight,
  SlideInDown 
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export default function RecipeDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { toggleFavorite, isFavorite } = useFavorites();
  
  const recipe = recipes.find(r => r.id === parseInt(id as string));

  if (!recipe) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>الوصفة غير موجودة</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: recipe.image }} style={styles.headerImage} />
          <View style={styles.imageOverlay} />
          <Animated.View style={styles.headerControls} entering={FadeInDown.delay(300)}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <ArrowLeft size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <FavoriteButton
              isFavorite={isFavorite(recipe.id)}
              onToggle={() => toggleFavorite(recipe.id)}
            />
          </Animated.View>
          <Animated.View style={styles.ratingOverlay} entering={FadeInUp.delay(500)}>
            <View style={styles.ratingBadge}>
              <Star size={16} color="#FFD700" fill="#FFD700" />
              <Text style={styles.ratingText}>4.8</Text>
            </View>
          </Animated.View>
        </View>

        <Animated.View style={styles.contentContainer} entering={SlideInDown.delay(400)}>
          {/* Recipe Title & Info */}
          <Animated.View style={styles.titleContainer} entering={FadeInUp.delay(600)}>
            <Animated.View style={styles.categoryContainer} entering={FadeInLeft.delay(700)}>
              <ChefHat size={18} color="#FF8C00" />
              <Text style={styles.categoryText}>{recipe.category}</Text>
            </Animated.View>
            <Text style={styles.recipeTitle}>{recipe.title}</Text>
            <Text style={styles.recipeDescription}>{recipe.description}</Text>
            
            <Animated.View style={styles.infoContainer} entering={FadeInUp.delay(800)}>
              <Animated.View style={styles.infoCard} entering={FadeInLeft.delay(900)}>
                <View style={styles.infoIconContainer}>
                  <Clock size={22} color="#FF8C00" />
                </View>
                <Text style={styles.infoLabel}>وقت التحضير</Text>
                <Text style={styles.infoValue}>{recipe.prepTime} دقيقة</Text>
              </Animated.View>
              <Animated.View style={styles.infoCard} entering={FadeInRight.delay(900)}>
                <View style={styles.infoIconContainer}>
                  <Users size={22} color="#FF8C00" />
                </View>
                <Text style={styles.infoLabel}>عدد الأشخاص</Text>
                <Text style={styles.infoValue}>{recipe.servings}</Text>
              </Animated.View>
            </Animated.View>
          </Animated.View>

          {/* Ingredients Section */}
          <Animated.View style={styles.section} entering={FadeInUp.delay(1000)}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>المكونات</Text>
              <View style={styles.sectionLine} />
            </View>
            <View style={styles.ingredientsContainer}>
              {recipe.ingredients.map((ingredient, index) => (
                <Animated.View 
                  key={index} 
                  style={styles.ingredientItem}
                  entering={FadeInRight.delay(1100 + (index * 50))}
                >
                  <View style={styles.ingredientNumber}>
                    <Text style={styles.ingredientNumberText}>{index + 1}</Text>
                  </View>
                  <Text style={styles.ingredientText}>{ingredient}</Text>
                </Animated.View>
              ))}
            </View>
          </Animated.View>

          {/* Instructions Section */}
          <Animated.View style={styles.section} entering={FadeInUp.delay(1200)}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>طريقة التحضير</Text>
              <View style={styles.sectionLine} />
            </View>
            <View style={styles.instructionsContainer}>
              {recipe.instructions.map((instruction, index) => (
                <Animated.View 
                  key={index} 
                  style={styles.instructionItem}
                  entering={FadeInLeft.delay(1300 + (index * 100))}
                >
                  <View style={styles.stepNumber}>
                    <Text style={styles.stepNumberText}>{index + 1}</Text>
                  </View>
                  <Text style={styles.instructionText}>{instruction}</Text>
                </Animated.View>
              ))}
            </View>
          </Animated.View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFBFC',
  },
  imageContainer: {
    position: 'relative',
    height: Math.max(320, width * 0.8),
  },
  headerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.6) 100%)',
  },
  headerControls: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : StatusBar.currentHeight ? StatusBar.currentHeight + 10 : 40,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Math.max(20, width * 0.05),
  },
  backButton: {
    width: Math.max(48, width * 0.12),
    height: Math.max(48, width * 0.12),
    borderRadius: Math.max(24, width * 0.06),
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    backdropFilter: 'blur(10px)',
  },
  ratingOverlay: {
    position: 'absolute',
    bottom: 20,
    left: Math.max(20, width * 0.05),
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingHorizontal: Math.max(12, width * 0.03),
    paddingVertical: Math.max(8, width * 0.02),
    borderRadius: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    marginBottom: 20,
  },
  ratingText: {
    fontSize: Math.min(14, width * 0.035),
    fontFamily: 'Almarai-Bold',
    color: '#FFFFFF',
    marginLeft: 6,
  },
  contentContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
    paddingTop: 35,
    paddingHorizontal: Math.max(20, width * 0.05),
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -5,
    },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  titleContainer: {
    marginBottom: 35,
  },
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryText: {
    fontSize: Math.min(16, width * 0.04),
    fontFamily: 'Almarai-Bold',
    color: '#FF8C00',
    marginLeft: 8,
  },
  recipeTitle: {
    fontSize: Math.min(32, width * 0.08),
    fontFamily: 'Almarai-Bold',
    color: '#2C3E50',
    textAlign: 'right',
    marginBottom: 12,
    lineHeight: Math.min(42, width * 0.105),
  },
  recipeDescription: {
    fontSize: Math.min(18, width * 0.045),
    fontFamily: 'Tajawal-Regular',
    color: '#7F8C8D',
    lineHeight: Math.min(28, width * 0.07),
    textAlign: 'right',
    marginBottom: 25,
  },
  infoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
  },
  infoCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FFF8F0',
    paddingVertical: Math.max(20, width * 0.05),
    paddingHorizontal: Math.max(15, width * 0.04),
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FFE4CC',
    elevation: 3,
    shadowColor: '#FF8C00',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  infoIconContainer: {
    width: Math.max(40, width * 0.1),
    height: Math.max(40, width * 0.1),
    borderRadius: Math.max(20, width * 0.05),
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    elevation: 2,
    shadowColor: '#FF8C00',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  infoLabel: {
    fontSize: Math.min(14, width * 0.035),
    fontFamily: 'Almarai-Regular',
    color: '#7F8C8D',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: Math.min(18, width * 0.045),
    fontFamily: 'Almarai-Bold',
    color: '#FF8C00',
  },
  section: {
    marginBottom: 35,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: Math.min(24, width * 0.06),
    fontFamily: 'Almarai-Bold',
    color: '#2C3E50',
    textAlign: 'right',
    marginRight: 15,
  },
  sectionLine: {
    flex: 1,
    height: 2,
    backgroundColor: '#FF8C00',
    borderRadius: 1,
  },
  ingredientsContainer: {
    backgroundColor: '#FAFBFC',
    borderRadius: 20,
    padding: Math.max(25, width * 0.06),
    borderWidth: 1,
    borderColor: '#F0F0F0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Math.max(15, width * 0.04),
    paddingVertical: Math.max(8, width * 0.02),
  },
  ingredientNumber: {
    width: Math.max(28, width * 0.07),
    height: Math.max(28, width * 0.07),
    borderRadius: Math.max(14, width * 0.035),
    backgroundColor: '#FF8C00',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: Math.max(15, width * 0.04),
    elevation: 2,
    shadowColor: '#FF8C00',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.3,
    shadowRadius: 2,
  },
  ingredientNumberText: {
    fontSize: Math.min(12, width * 0.03),
    fontFamily: 'Almarai-Bold',
    color: '#FFFFFF',
  },
  ingredientText: {
    fontSize: Math.min(17, width * 0.043),
    fontFamily: 'Tajawal-Regular',
    color: '#2C3E50',
    flex: 1,
    textAlign: 'right',
    lineHeight: Math.min(26, width * 0.065),
  },
  instructionsContainer: {
    backgroundColor: '#FAFBFC',
    borderRadius: 20,
    padding: Math.max(25, width * 0.06),
    borderWidth: 1,
    borderColor: '#F0F0F0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Math.max(25, width * 0.06),
    paddingVertical: Math.max(5, width * 0.01),
  },
  stepNumber: {
    width: Math.max(35, width * 0.09),
    height: Math.max(35, width * 0.09),
    borderRadius: Math.max(17.5, width * 0.045),
    backgroundColor: '#FF8C00',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: Math.max(18, width * 0.045),
    marginTop: 2,
    elevation: 3,
    shadowColor: '#FF8C00',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  stepNumberText: {
    fontSize: Math.min(16, width * 0.04),
    fontFamily: 'Almarai-Bold',
    color: '#FFFFFF',
  },
  instructionText: {
    fontSize: Math.min(17, width * 0.043),
    fontFamily: 'Tajawal-Regular',
    color: '#2C3E50',
    lineHeight: Math.min(28, width * 0.07),
    flex: 1,
    textAlign: 'right',
  },
  errorText: {
    fontSize: Math.min(20, width * 0.05),
    fontFamily: 'Almarai-Bold',
    color: '#DC143C',
    textAlign: 'center',
    marginTop: 50,
  },
});