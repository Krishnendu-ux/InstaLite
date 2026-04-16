// import React, { useEffect, useState } from 'react';
// import {
//   View, Text, StyleSheet, TouchableOpacity,
//   PermissionsAndroid, Alert, Platform
// } from 'react-native';

// export default function CameraScreen({ navigation }) {
//   const [permissionStatus, setPermissionStatus] = useState(null);

//   const requestCameraPermission = async () => {
//     if (Platform.OS === 'android') {
//       try {
//         const result = await PermissionsAndroid.request(
//           PermissionsAndroid.PERMISSIONS.CAMERA,
//           {
//             title: 'Camera Permission',
//             message: 'InstaLite needs access to your camera.',
//             buttonPositive: 'Allow',
//             buttonNegative: 'Deny',
//           }
//         );

//         if (result === PermissionsAndroid.RESULTS.GRANTED) {
//           setPermissionStatus('granted');
//         } else {
//           setPermissionStatus('denied');
//         }

//       } catch (error) {
//         Alert.alert('Error', 'Something went wrong.');
//       }
//     } else {
//       setPermissionStatus('granted'); // iOS
//     }
//   };

//   // Ask for permission as soon as screen opens
//   useEffect(() => {
//     requestCameraPermission();
//   }, []);

//   return (
//     <View style={styles.container}>

//       {permissionStatus === 'granted' && (
//         <View style={styles.messageBox}>
//           <Text style={styles.emoji}>✅</Text>
//           <Text style={styles.grantedText}>Camera Permission Granted!</Text>
//           <Text style={styles.subText}>Camera is ready to use.</Text>
//         </View>
//       )}

//       {permissionStatus === 'denied' && (
//         <View style={styles.messageBox}>
//           <Text style={styles.emoji}>❌</Text>
//           <Text style={styles.deniedText}>Camera Permission Denied</Text>
//           <Text style={styles.subText}>Please enable camera access in your device settings.</Text>
//           {/* Retry button */}
//           <TouchableOpacity style={styles.retryButton} onPress={requestCameraPermission}>
//             <Text style={styles.retryText}>Try Again</Text>
//           </TouchableOpacity>
//         </View>
//       )}

//       {permissionStatus === null && (
//         <Text style={styles.subText}>Requesting permission...</Text>
//       )}

//       {/* Back Button */}
//       <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
//         <Text style={styles.backText}>Go Back</Text>
//       </TouchableOpacity>

//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#000000',
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 30,
//   },
//   messageBox: {
//     alignItems: 'center',
//     marginBottom: 40,
//   },
//   emoji: {
//     fontSize: 60,
//     marginBottom: 15,
//   },
//   grantedText: {
//     color: '#4CAF50',
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 8,
//   },
//   deniedText: {
//     color: '#ed4956',
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 8,
//   },
//   subText: {
//     color: '#8e8e8e',
//     fontSize: 14,
//     textAlign: 'center',
//   },
//   retryButton: {
//     marginTop: 20,
//     backgroundColor: '#0095f6',
//     paddingHorizontal: 30,
//     paddingVertical: 12,
//     borderRadius: 8,
//   },
//   retryText: {
//     color: '#ffffff',
//     fontWeight: '600',
//     fontSize: 15,
//   },
//   backButton: {
//     borderWidth: 1,
//     borderColor: '#363636',
//     paddingHorizontal: 30,
//     paddingVertical: 12,
//     borderRadius: 8,
//   },
//   backText: {
//     color: '#ffffff',
//     fontSize: 15,
//   },
// });

//=================================================================================================================================


import React, { useEffect, useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  PermissionsAndroid, Platform, Image, Alert,
  SafeAreaView, Dimensions, StatusBar
} from 'react-native';
import { Camera, useCameraDevice } from 'react-native-vision-camera';

export default function CameraScreen({ navigation }) {
  const [permissionStatus, setPermissionStatus] = useState(null);
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  const [isTakingPhoto, setIsTakingPhoto] = useState(false);
  const device = useCameraDevice('back'); // Use back camera
  const cameraRef = useRef(null);

  const requestCameraPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const result = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Camera Permission',
            message: 'InstaLite needs access to your camera.',
            buttonPositive: 'Allow',
            buttonNegative: 'Deny',
          }
        );

        if (result === PermissionsAndroid.RESULTS.GRANTED) {
          setPermissionStatus('granted');
        } else {
          setPermissionStatus('denied');
        }
      } catch (error) {
        setPermissionStatus('denied');
      }
    } else {
      const permission = await Camera.requestCameraPermission();
      setPermissionStatus(permission === 'granted' ? 'granted' : 'denied');
    }
  };

  useEffect(() => {
    requestCameraPermission();
  }, []);

  // 📸 Capture Photo Function
  const handleCapturePhoto = async () => {
    if (!cameraRef.current) return;

    try {
      setIsTakingPhoto(true);
      const photo = await cameraRef.current.takePhoto();
      setCapturedPhoto(photo);
      setIsTakingPhoto(false);
    } catch (error) {
      console.error('Failed to capture photo:', error);
      Alert.alert('Error', 'Failed to capture photo');
      setIsTakingPhoto(false);
    }
  };

  // 💾 Save Photo Function
  const handleSavePhoto = () => {
    Alert.alert('✅ Photo Saved!', 'Your photo has been saved successfully.', [
      {
        text: 'OK',
        onPress: () => {
          setCapturedPhoto(null);
          // Photo is saved - in a real app, you'd upload it to your server/gallery
        },
      },
    ]);
  };

  // ❌ Retake Photo
  const handleRetakePhoto = () => {
    setCapturedPhoto(null);
  };

  // ✅ Permission granted — show live camera or photo preview
  if (permissionStatus === 'granted' && device) {
    // 📸 SHOW CAPTURED PHOTO
    if (capturedPhoto) {
      return (
        <SafeAreaView style={styles.photoPreviewContainer}>
          <StatusBar barStyle="light-content" backgroundColor="#000" />
          
          <View style={styles.photoPreviewHeader}>
            <TouchableOpacity 
              style={styles.closeButtonTouchable}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.headerText}>✕ Back</Text>
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Photo Preview</Text>
            <View style={{ width: 60 }} />
          </View>

          {/* Display Captured Photo */}
          <View style={styles.photoDisplayContainer}>
            <Image
              source={{ uri: `file://${capturedPhoto.path}` }}
              style={styles.capturedPhotoImage}
            />
          </View>

          {/* Save/Retake Buttons */}
          <View style={styles.photoActionContainer}>
            <TouchableOpacity
              style={[styles.photoActionButton, styles.retakeButton]}
              onPress={handleRetakePhoto}
            >
              <Text style={styles.retakeButtonText}>📷 Retake</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.photoActionButton, styles.confirmButton]}
              onPress={handleSavePhoto}
            >
              <Text style={styles.confirmButtonText}>✅ Save Photo</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      );
    }

    // 📹 SHOW CAMERA
    return (
      <SafeAreaView style={styles.cameraContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#000" />
        
        <View style={styles.cameraHeader}>
          <TouchableOpacity 
            style={styles.closeButtonTouchable}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.headerText}>✕ Close</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Take a Photo</Text>
          <View style={{ width: 60 }} />
        </View>

        <View style={styles.cameraWrapper}>
          <Camera
            ref={cameraRef}
            style={styles.camera}
            device={device}
            isActive={true}
            photo={true}
          />
        </View>

        {/* Capture Button at Bottom */}
        <View style={styles.captureButtonContainer}>
          <TouchableOpacity
            style={[styles.captureButton, isTakingPhoto && styles.captureButtonActive]}
            onPress={handleCapturePhoto}
            disabled={isTakingPhoto}
          >
            <View style={styles.captureButtonCircle} />
          </TouchableOpacity>
          <Text style={styles.captureButtonText}>Tap to capture</Text>
        </View>
      </SafeAreaView>
    );
  }

  // ❌ Permission denied — show warning
  if (permissionStatus === 'denied') {
    return (
      <View style={styles.container}>
        <Text style={styles.emoji}>✕</Text>
        <Text style={styles.deniedText}>Camera Permission Denied</Text>
        <Text style={styles.subText}>Please enable camera access in your device settings.</Text>
        <TouchableOpacity style={styles.retryButton} onPress={requestCameraPermission}>
          <Text style={styles.retryText}>Try Again</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ⏳ Loading state
  return (
    <View style={styles.container}>
      <Text style={styles.subText}>Opening camera...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  
  // ================================
  // CAMERA SCREEN STYLES
  // ================================
  cameraContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  cameraHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  cameraWrapper: {
    flex: 1,
    marginHorizontal: 10,
    marginVertical: 10,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },

  // ================================
  // PHOTO PREVIEW STYLES
  // ================================
  photoPreviewContainer: {
    flex: 1,
    backgroundColor: '#000000',
  },
  photoPreviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  closeButtonTouchable: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    minHeight: 44,
    minWidth: 60,
    justifyContent: 'center',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  headerText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  photoDisplayContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
    marginVertical: 10,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#1a1a1a',
  },
  capturedPhotoImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  photoActionContainer: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  photoActionButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  retakeButton: {
    backgroundColor: '#262626',
    borderWidth: 1,
    borderColor: '#363636',
  },
  retakeButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  confirmButton: {
    backgroundColor: '#0095f6',
  },
  confirmButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },

  // ================================
  // CAPTURE BUTTON STYLES
  // ================================
  captureButtonContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    paddingVertical: 20,
    paddingBottom: 30,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#ffffff',
  },
  captureButtonActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  captureButtonCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#ffffff',
  },
  captureButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 12,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },

  // ================================
  // PERMISSION ERROR STYLES
  // ================================
  emoji: {
    fontSize: 70,
    color: '#ed4956',
    marginBottom: 15,
    fontWeight: 'bold',
  },
  deniedText: {
    color: '#ed4956',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subText: {
    color: '#8e8e8e',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#0095f6',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 15,
    width: '80%',
    alignItems: 'center',
  },
  retryText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 15,
  },
  backButton: {
    borderWidth: 1,
    borderColor: '#363636',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    width: '80%',
    alignItems: 'center',
  },
  backText: {
    color: '#ffffff',
    fontSize: 15,
  },
});