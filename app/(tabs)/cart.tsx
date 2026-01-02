import { Button, FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart } from '../../src/store/cartSlice';
import { RootState } from '../../src/store/store';

export default function CartScreen() {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.cart.items);
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1, padding: 12 }}>
        {items.length === 0 ? (
          <Text style={{ textAlign: 'center', marginTop: 40 }}>
            Cart is empty
          </Text>
        ) : (
          <FlatList
            data={items}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={{ marginBottom: 12 }}>
                <Text>{item.title}</Text>
                <Button
                  title="Remove"
                  onPress={() => dispatch(removeFromCart(item.id))}
                />
              </View>
            )}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

