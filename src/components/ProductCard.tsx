import { useRouter } from 'expo-router';
import { Image, Text, TouchableOpacity } from 'react-native';
import { Product } from '../types/product';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const router = useRouter();

  return (
    <TouchableOpacity
      onPress={() => router.push(`/product/${product.id}`)}
      style={{
        marginBottom: 12,
        padding: 12,
        backgroundColor: '#fff',
        borderRadius: 8,
      }}
    >
      <Image
        source={{ uri: product.image }}
        style={{ height: 120, resizeMode: 'contain'}}
      />
      <Text numberOfLines={1} style={{ fontWeight: '600', marginTop: 8 }}>
        {product.title}
      </Text>
      <Text style={{ marginTop: 4 }}>${product.price}</Text>
    </TouchableOpacity>
  );
}
