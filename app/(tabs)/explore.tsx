import { Image } from 'expo-image';
import { Platform, StyleSheet, Text, View } from 'react-native';

import { Collapsible } from '@/components/ui/collapsible';
import { ExternalLink } from '@/components/external-link';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';
import { Button } from 'heroui-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TabTwoScreen() {
  return (
    <SafeAreaView>
    <View style={styles.container}>
      <Text style={styles.text}>
        dd
      </Text>

      <Button className='text-white' >testb</Button>
    </View>
    </SafeAreaView>

  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    // backgroundColor:"red"
  }
  ,

  text: {
    color: "white",
    margin: 10
  }

});
