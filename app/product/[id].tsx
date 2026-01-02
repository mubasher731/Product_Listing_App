import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, Button, Image, ScrollView, Text, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../src/store/cartSlice';
import { Product } from '../../src/types/product';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const dispatch = useDispatch();

  const { data, isLoading, error } = useQuery<Product>({
    queryKey: ['product', id],
    queryFn: async () => {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      if (!res.ok) {
        throw new Error('Failed to fetch product');
      }
      return res.json();
    },
  });

  if (isLoading) {
    return <ActivityIndicator style={{ marginTop: 40 }} />;
  }

  if (error || !data) {
    return <Text style={{ marginTop: 40 }}>Failed to load product</Text>;
  }

  const handleAddToCart = () => {
    dispatch(addToCart(data));
    router.back(); // close modal
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Image
        source={{ uri: data.image }}
        style={{ height: 220, resizeMode: 'contain' }}
      />

      <Text style={{ fontSize: 18, fontWeight: '700', marginTop: 16 }}>
        {data.title}
      </Text>

      <Text style={{ fontSize: 16, marginTop: 8 }}>
        ${data.price}
      </Text>

      <Text style={{ marginTop: 12, lineHeight: 20 }}>
        {data.description}
      </Text>

      <View style={{ marginTop: 20 }}>
        <Button title="Add to Cart" onPress={handleAddToCart} />
      </View>

      <View style={{ marginTop: 10 }}>
        <Button title="Go Back" onPress={() => router.back()} />
      </View>
    </ScrollView>
  );
}
