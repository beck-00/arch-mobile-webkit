import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import { WebView } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

// Custom Header Component
function CustomHeader({ 
  title, 
  showBackButton = false, 
  onBackPress 
}: { 
  title: string; 
  showBackButton?: boolean; 
  onBackPress?: () => void; 
}) {
  return (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        {showBackButton && (
          <TouchableOpacity style={styles.backButton} onPress={onBackPress}>
            <Ionicons name="chevron-back" size={28} color="#333" />
          </TouchableOpacity>
        )}
        {!showBackButton && (
          <Text style={styles.headerTitle}>
            {title}
          </Text>
        )}
      </View>
      <TouchableOpacity style={styles.headerButton}>
        <Ionicons name="notifications-outline" size={24} color="#333" />
      </TouchableOpacity>
    </View>
  );
}

// Script to hide both header and footer
const hideHeaderScript = `
  (function() {
    window.ReactNativeWebView?.postMessage('Script started');
    
    function hideHeaderAndFooter() {
      try {
        // Method 1: Hide by CSS
        const style = document.createElement('style');
        style.innerHTML = \`
          /* Hide header elements */
          header { display: none !important; }
          .header { display: none !important; }
          [data-sticky-header] { display: none !important; }
          
          /* Hide footer elements */
          .footer-main { display: none !important; }
          footer { display: none !important; }
          .footer { display: none !important; }
          .footer-info { display: none !important; }
          .footer-contacts { display: none !important; }
          [class*="footer"] { display: none !important; }
          
          /* Hide newsletter section */
          .eyeva__newsletter { display: none !important; }
          section.eyeva__newsletter { display: none !important; }
          .eyeva__newsletter-form { display: none !important; }
          .eyeva__newsletter-heading { display: none !important; }
          
          /* Hide help boxes section */
          .help-boxes-section { display: none !important; }
          section.help-boxes-section { display: none !important; }
          .help-boxes-container { display: none !important; }
          .help-box-wrapper { display: none !important; }
          .help-box { display: none !important; }
          
          /* Hide breadcrumbs */
          nav[aria-label="Breadcrumb"] { display: none !important; }
          .breadcrumbs { display: none !important; }
          ol.breadcrumbs { display: none !important; }
          .breadcrumb { display: none !important; }
          .breadcrumb-label { display: none !important; }
        \`;
        document.head.appendChild(style);
        
        // Method 2: Remove header elements directly
        const headers = document.querySelectorAll('header, .header, [data-sticky-header]');
        headers.forEach(header => {
          if (header) {
            header.style.display = 'none';
            header.remove();
          }
        });
        
        // Method 3: Remove footer elements directly
        const footers = document.querySelectorAll('.footer-main, footer, .footer, [class*="footer"]');
        footers.forEach(footer => {
          if (footer) {
            footer.style.display = 'none';
            footer.remove();
          }
        });
        
        // Method 4: Remove newsletter elements directly
        const newsletters = document.querySelectorAll('.eyeva__newsletter, section.eyeva__newsletter');
        newsletters.forEach(newsletter => {
          if (newsletter) {
            newsletter.style.display = 'none';
            newsletter.remove();
          }
        });
        
        // Method 5: Remove help boxes elements directly
        const helpBoxes = document.querySelectorAll('.help-boxes-section, section.help-boxes-section');
        helpBoxes.forEach(helpBox => {
          if (helpBox) {
            helpBox.style.display = 'none';
            helpBox.remove();
          }
        });
        
        // Method 6: Remove breadcrumb elements directly
        const breadcrumbs = document.querySelectorAll('nav[aria-label="Breadcrumb"], .breadcrumbs, ol.breadcrumbs');
        breadcrumbs.forEach(breadcrumb => {
          if (breadcrumb) {
            breadcrumb.style.display = 'none';
            breadcrumb.remove();
          }
        });
        
        window.ReactNativeWebView?.postMessage(\`Headers removed: \${headers.length}, Footers removed: \${footers.length}, Newsletters removed: \${newsletters.length}, Help boxes removed: \${helpBoxes.length}, Breadcrumbs removed: \${breadcrumbs.length}\`);
        
        // Method 4: Hide first element if it looks like a header
        const firstElement = document.body?.firstElementChild;
        if (firstElement && firstElement.tagName === 'HEADER') {
          firstElement.style.display = 'none';
          firstElement.remove();
          window.ReactNativeWebView?.postMessage('First element was header - removed');
        }
        
        // Method 5: Hide last element if it looks like a footer
        const lastElement = document.body?.lastElementChild;
        if (lastElement && (lastElement.tagName === 'FOOTER' || lastElement.className.includes('footer'))) {
          lastElement.style.display = 'none';
          lastElement.remove();
          window.ReactNativeWebView?.postMessage('Last element was footer - removed');
        }
        
      } catch (error) {
        window.ReactNativeWebView?.postMessage(\`Error: \${error.message}\`);
      }
    }
    
    // Run immediately
    hideHeaderAndFooter();
    
    // Run when DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', hideHeaderAndFooter);
    }
    
    // Run with delays to catch dynamic content
    setTimeout(hideHeaderAndFooter, 500);
    setTimeout(hideHeaderAndFooter, 1500);
    setTimeout(hideHeaderAndFooter, 3000);
    
    window.ReactNativeWebView?.postMessage('Script completed');
  })();
  true;
`;

function HomeScreen() {
  const [currentUrl, setCurrentUrl] = React.useState('https://archdancewear.com');
  const [canGoBack, setCanGoBack] = React.useState(false);
  const webViewRef = React.useRef<WebView>(null);

  const handleMessage = (event: any) => {
    console.log('Message from WebView:', event.nativeEvent.data);
  };

  const handleNavigationStateChange = (navState: any) => {
    setCurrentUrl(navState.url);
    setCanGoBack(navState.canGoBack);
  };

  const handleBackPress = () => {
    if (webViewRef.current && canGoBack) {
      webViewRef.current.goBack();
    }
  };

  // Check if current page is a product page
  const isProductPage = currentUrl.includes('/products/') || 
                       currentUrl.includes('/product/') ||
                       currentUrl !== 'https://archdancewear.com';

  const getHeaderTitle = () => {
    if (currentUrl.includes('/products/') || currentUrl.includes('/product/')) {
      return 'Product';
    }
    return 'Arch Dancewear';
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CustomHeader 
        title={getHeaderTitle()} 
        showBackButton={isProductPage && canGoBack}
        onBackPress={handleBackPress}
      />
      <WebView 
        ref={webViewRef}
        source={{ uri: 'https://archdancewear.com' }} 
        style={styles.webview}
        injectedJavaScript={hideHeaderScript}
        onMessage={handleMessage}
        onNavigationStateChange={handleNavigationStateChange}
        onLoadEnd={() => {
          console.log('Page loaded');
        }}
        onLoadStart={() => {
          console.log('Page loading...');
        }}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        mixedContentMode="compatibility"
      />
    </SafeAreaView>
  );
}

function SearchScreen() {
  const handleMessage = (event: any) => {
    console.log('Search WebView Message:', event.nativeEvent.data);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CustomHeader title="Search" />
      <WebView 
        source={{ uri: 'https://archdancewear.com/search' }} 
        style={styles.webview}
        injectedJavaScript={hideHeaderScript}
        onMessage={handleMessage}
        onLoadEnd={() => console.log('Search page loaded')}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        mixedContentMode="compatibility"
      />
    </SafeAreaView>
  );
}

function BrandsScreen() {
  const handleMessage = (event: any) => {
    console.log('Brands WebView Message:', event.nativeEvent.data);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CustomHeader title="Brands" />
      <WebView 
        source={{ uri: 'https://archdancewear.com/brands' }} 
        style={styles.webview}
        injectedJavaScript={hideHeaderScript}
        onMessage={handleMessage}
        onLoadEnd={() => console.log('Brands page loaded')}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        mixedContentMode="compatibility"
      />
    </SafeAreaView>
  );
}

function WishlistScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CustomHeader title="Wishlist" />
      <View style={styles.screen}>
        <Text>Wishlist</Text>
        <Text style={styles.subtext}>Your saved items will appear here</Text>
      </View>
    </SafeAreaView>
  );
}

function MeScreen() {
  const handleMessage = (event: any) => {
    console.log('Account WebView Message:', event.nativeEvent.data);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <CustomHeader title="Account" />
      <WebView 
        source={{ uri: 'https://archdancewear.com/login' }} 
        style={styles.webview}
        injectedJavaScript={hideHeaderScript}
        onMessage={handleMessage}
        onLoadEnd={() => console.log('Account page loaded')}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        mixedContentMode="compatibility"
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName: keyof typeof Ionicons.glyphMap;

              if (route.name === 'Home') {
                iconName = focused ? 'home' : 'home-outline';
              } else if (route.name === 'Search') {
                iconName = focused ? 'search' : 'search-outline';
              } else if (route.name === 'Brands') {
                iconName = focused ? 'storefront' : 'storefront-outline';
              } else if (route.name === 'Wishlist') {
                iconName = focused ? 'heart' : 'heart-outline';
              } else if (route.name === 'Me') {
                iconName = focused ? 'person' : 'person-outline';
              } else {
                iconName = 'home';
              }

              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#007AFF',
            tabBarInactiveTintColor: 'gray',
            headerShown: false,
          })}
        >
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="Search" component={SearchScreen} />
          <Tab.Screen name="Brands" component={BrandsScreen} />
          <Tab.Screen name="Wishlist" component={WishlistScreen} />
          <Tab.Screen name="Me" component={MeScreen} />
        </Tab.Navigator>
      </NavigationContainer>
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  webview: {
    flex: 1,
  },
  subtext: {
    marginTop: 10,
    color: 'gray',
    fontSize: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  headerTitleWithBack: {
    marginLeft: 8,
  },
  backButton: {
    padding: 4,
    marginRight: 8,
  },
  headerButton: {
    padding: 4,
  },
});