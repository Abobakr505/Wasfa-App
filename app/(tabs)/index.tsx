import React, { useState, useMemo } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  Image, 
  StyleSheet, 
  TextInput,
  SafeAreaView,
  Dimensions,
  Platform,
  StatusBar
} from 'react-native';
import { Search, Clock, Users, Star } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { recipes } from '@/data/recipes';
import { AnimatedCard } from '@/components/AnimatedCard';
import { FavoriteButton } from '@/components/FavoriteButton';
import { useFavorites } from '@/hooks/useFavorites';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

const { width } = Dimensions.get('window');
const CARD_MARGIN = 20;
const CARD_WIDTH = width - (CARD_MARGIN * 2);

export default function RecipesScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  const filteredRecipes = useMemo(() => {
    if (!searchQuery.trim()) return recipes;
    return recipes.filter(recipe =>
      recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.ingredients.some(ingredient => 
        ingredient.toLowerCase().includes(searchQuery.toLowerCase())
      )
    );
  }, [searchQuery]);

  const renderRecipe = ({ item, index }: { item: typeof recipes[0], index: number }) => (
    <AnimatedCard
      style={[styles.recipeCard, { width: CARD_WIDTH } ]}
      onPress={() => router.push(`/recipe/${item.id}`)}
      delay={index * 100}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.recipeImage} />
        <View style={styles.imageGradient} />
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{item.category}</Text>
        </View>
        <View style={styles.ratingContainer}>
          <Star size={14} color="#FFD700" fill="#FFD700" />
          <Text style={styles.ratingText}>4.8</Text>
        </View>
        <FavoriteButton
          isFavorite={isFavorite(item.id)}
          onToggle={() => toggleFavorite(item.id)}
          style={styles.favoriteButton}
        />
      </View>
      <View style={styles.recipeContent}>
        <Text style={styles.recipeTitle}>{item.title}</Text>
        <Text style={styles.recipeDescription} numberOfLines={2}>
          {item.description}
        </Text>
        <View style={styles.recipeInfo}>
          <View style={styles.infoItem}>
            <Clock size={16} color="#FF8C00" />
            <Text style={styles.infoText}>{item.prepTime} دقيقة</Text>
          </View>
          <View style={styles.infoItem}>
            <Users size={16} color="#FF8C00" />
            <Text style={styles.infoText}>{item.servings} أشخاص</Text>
          </View>
        </View>
      </View>
    </AnimatedCard>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#FF8C00" />
      <View style={styles.headerContainer}>
        <Animated.View style={styles.header} entering={FadeInUp.delay(200)}>
          <Text style={styles.headerTitle}>كتاب الوصفات</Text>
          <Text style={styles.headerSubtitle}>اكتشف وصفات لذيذة ومميزة</Text>
        </Animated.View>
      </View>

      <Animated.View style={styles.searchContainer} entering={FadeInDown.delay(400)}>
        <View style={styles.searchWrapper}>
          <Search size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="ابحث عن وصفة..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#B0B0B0"
          />
        </View>
      </Animated.View>

      <FlatList
        data={filteredRecipes}
        renderItem={renderRecipe}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={10}
      />
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFBFC',
  },
  headerContainer: {
    backgroundColor: '#FF8C00',
    paddingTop: Platform.OS === 'ios' ? 0 : 25,
    elevation: 8,
    shadowColor: '#FF8C00',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  header: {
    backgroundColor: '#FF8C00',
    paddingHorizontal: Math.max(20, width * 0.05),
    paddingVertical: Math.max(25, width * 0.06),
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerTitle: {
    fontSize: Math.min(32, width * 0.08),
    fontFamily: 'Almarai-Bold',
    color: '#FFFFFF',
    textAlign: 'right',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: Math.min(18, width * 0.045),
    fontFamily: 'Almarai-Regular',
    color: '#FFFFFF',
    opacity: 0.9,
    textAlign: 'right',
  },
  searchContainer: {
    paddingHorizontal: CARD_MARGIN,
    paddingVertical: 20,
    backgroundColor: '#FAFBFC',
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    paddingHorizontal: 15,
    height: Math.max(55, width * 0.14),
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: Math.min(18, width * 0.045),
    fontFamily: 'Tajawal-Regular',
    color: '#2C3E50',
    textAlign: 'right',
    padding:10,
    borderRadius:10,
  },
  listContainer: {
    paddingHorizontal: CARD_MARGIN,
    paddingTop: 10,
    paddingBottom: 100,
  },
  recipeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    marginBottom: 5,
    alignSelf: 'center',
  },
  imageContainer: {
    position: 'relative',
  },
  recipeImage: {
    width: '100%',
    height: Math.max(200, width * 0.5),
    resizeMode: 'cover',
  },
  imageGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.4) 100%)',
  },
  categoryBadge: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: 'rgba(255, 140, 0, 0.9)',
    paddingHorizontal: Math.max(12, width * 0.03),
    paddingVertical: Math.max(6, width * 0.015),
    borderRadius: 15,
    elevation: 3,
    shadowColor: '#FF8C00',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  categoryText: {
    fontSize: Math.min(12, width * 0.03),
    fontFamily: 'Almarai-Bold',
    color: '#FFFFFF',
  },
  favoriteButton: {
    position: 'absolute',
    top: 15,
    left: 15,
  },
  ratingContainer: {
    position: 'absolute',
    bottom: 15,
    left: 15,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  ratingText: {
    fontSize: Math.min(12, width * 0.03),
    fontFamily: 'Almarai-Bold',
    color: '#FFFFFF',
    marginLeft: 4,
  },
  recipeContent: {
    padding: Math.max(20, width * 0.05),
  },
  recipeTitle: {
    fontSize: Math.min(22, width * 0.055),
    fontFamily: 'Almarai-Bold',
    color: '#2C3E50',
    marginBottom: 10,
    textAlign: 'right',
    lineHeight: Math.min(30, width * 0.075),
  },
  recipeDescription: {
    fontSize: Math.min(16, width * 0.04),
    fontFamily: 'Tajawal-Regular',
    color: '#7F8C8D',
    lineHeight: Math.min(24, width * 0.06),
    marginBottom: 15,
    textAlign: 'right',
  },
  recipeInfo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#F8F9FA',
    borderRadius: 15,
    paddingVertical: Math.max(12, width * 0.03),
    paddingHorizontal: 15,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    fontSize: Math.min(14, width * 0.035),
    fontFamily: 'Almarai-Bold',
    color: '#2C3E50',
    marginLeft: 5,
  },
  separator: {
    height: Math.max(20, width * 0.05),
  },
});

