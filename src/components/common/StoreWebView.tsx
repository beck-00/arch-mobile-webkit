import React, { useRef, useState } from 'react';
import { WebView } from 'react-native-webview';
import { View, ActivityIndicator } from 'react-native';
import { Linking } from 'react-native';
import { styles } from '@/styles/components/StoreWebView.styles';

interface StoreWebViewProps {
  initialUrl: string;
}

export const StoreWebView: React.FC<StoreWebViewProps> = ({ initialUrl }) => {
  const webViewRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);

  // Handle external links - Important for security and UX
  const handleNavigationStateChange = (navState: any) => {
    const { url } = navState;
    // Check if the URL is external
    if (!url.includes('your-store-domain.com')) {
      Linking.openURL(url);
      return false;
    }
    return true;
  };

  return (
    <View style={styles.container}>
      <WebView
        ref={webViewRef}
        source={{ uri: initialUrl }}
        style={styles.webview}
        onLoadStart={() => setIsLoading(true)}
        onLoadEnd={() => setIsLoading(false)}
        onNavigationStateChange={handleNavigationStateChange}
        javaScriptEnabled={true}         // Required for modern web apps
        domStorageEnabled={true}         // Required for local storage
        startInLoadingState={true}       // Shows loading indicator on initial load
        scalesPageToFit={true}          // Ensures proper page scaling
        renderLoading={() => (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#0000ff" />
          </View>
        )}
      />
      {isLoading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      )}
    </View>
  );
};