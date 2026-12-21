import { useCallback, useMemo } from 'react';
import { View, Text, FlatList, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components/Screen';
import { Btn } from '@/components/Btn';
import { ListingCard } from '@/components/ListingCard';
import { useApp } from '@/store/AppContext';
import { ListingState } from '@/features/listing/components/shared';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import type { Listing } from '@/types/listing';

export function FavoritesScreen({ navigation }: any) {
  const { favs, listings, listingsLoading, listingsError, refreshListings } = useApp();
  const { colors } = useTheme();
  const { t } = useLanguage();

  const data = useMemo(() => {
    const favSet = new Set(favs);
    return listings.filter((l) => favSet.has(l.id));
  }, [listings, favs]);

  const keyExtractor = useCallback((l: Listing) => l.id, []);
  const renderItem = useCallback(
    ({ item }: { item: Listing }) => <ListingCard l={item} sub="bed" />,
    []
  );

  return (
    <Screen>
      <Text
        accessibilityRole="header"
        style={{ fontSize: 24, fontWeight: '700', color: colors.text, padding: 16 }}
      >
        {t.favorites.title}
      </Text>
      <FlatList
        data={data}
        keyExtractor={keyExtractor}
        contentContainerStyle={{ padding: 16 }}
        renderItem={renderItem}
        initialNumToRender={6}
        maxToRenderPerBatch={6}
        windowSize={5}
        removeClippedSubviews
        refreshControl={
          <RefreshControl
            refreshing={listingsLoading && listings.length > 0}
            onRefresh={() => void refreshListings()}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        ListEmptyComponent={
          listingsLoading || listingsError ? (
            <ListingState
              loading={listingsLoading}
              error={listingsError}
              onRetry={() => void refreshListings()}
            />
          ) : (
            <View style={{ alignItems: 'center', marginTop: 80, paddingHorizontal: 24 }}>
              <Ionicons name="heart-outline" size={56} color={colors.border} />
              <Text style={{ color: colors.muted, marginTop: 12, textAlign: 'center' }}>
                {t.favorites.empty}
              </Text>
              <Btn
                title={t.favorites.startExploring}
                onPress={() => navigation.navigate('Search')}
                style={{ marginTop: 20 }}
              />
            </View>
          )
        }
      />
    </Screen>
  );
}
