import CustomModal from '@/components/CustomModal';
import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { useRef, useState } from 'react';
import { Image, Pressable, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [image, setImage] = useState<string | null>(null);
  const [facing, setFacing] = useState<CameraType>('front');
  const [permission, requestPermission] = useCameraPermissions();
  const [showCamera, setShowCamera] = useState<boolean>(false);
  const cameraRef = useRef<CameraView | null>(null);
  const [modalPermission, setModalPermission] = useState<boolean>(false);

  const onClose = () => {
    setModalVisible(false);
  };

  const onClosePermission = () => {
    setModalPermission(false);
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    console.log(result);
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const toggleCameraFacing = () => {
    setFacing((current) => (current === 'back' ? 'front' : 'back'));
  };

  const authorizeCamera = () => {
    if (!permission?.granted) {
      setModalPermission(true);
      return;
    }
  };

  const takePicture = async () => {
    authorizeCamera();
    if (cameraRef.current) {
      const options = {
        quality: 0.5,
        base64: true,
        skipProcessing: true,
      };
      const data = await cameraRef.current.takePictureAsync(options);
      const photo = data?.uri;
      if (photo) {
        await cameraRef.current.pausePreview();
        console.log('picture', photo);
      }
    }
  };

  return showCamera ? (
    <CameraView style={styles.camera} facing={facing} ref={cameraRef}>
      <View style={styles.buttonContainer}>
        <Pressable onPress={takePicture}>
          <Text style={{ fontSize: 18, marginBottom: 10, color: 'white' }}>Take Picture</Text>
        </Pressable>
        <Pressable onPress={toggleCameraFacing}>
          <Text style={{ fontSize: 18, marginBottom: 10, color: 'white' }}>Flip Camera</Text>
        </Pressable>
      </View>
    </CameraView>
  ) : (
    <SafeAreaView style={{ flex: 1, paddingBottom: 84, backgroundColor: '#15151B' }}>
      <View style={styles.container}>
        <View style={styles.titleContainter}>
          <Text style={styles.title}>Commencez par choisir une photo</Text>
          <Text style={styles.subtitle}>Nous retirerons le fond et vous pourrez jouer avec le design avant de l’imprimer</Text>
        </View>
        <View style={styles.imageContainer}>
          <View style={{ position: 'relative', width: 350, height: 350 }}>
            <Image source={require('@/assets/images/first-sticker.png')} style={{ position: 'absolute', top: 0, right: '20%' }} />
            <Image source={require('@/assets/images/second-sticker.png')} style={{ position: 'absolute', top: '20%', left: '40%' }} />
          </View>
        </View>
        <TouchableOpacity style={styles.button} onPress={() => setModalVisible(true)}>
          <Text style={styles.buttonText}>Sélectionner une photo</Text>
        </TouchableOpacity>
      </View>

      <CustomModal open={modalVisible} onClose={onClose}>
        <View>
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              authorizeCamera();
              setShowCamera(true);
            }}
          >
            <Text style={styles.buttonText}>Prendre une photo</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={pickImage}>
            <Text style={styles.buttonText}>Importer des photos</Text>
          </TouchableOpacity>
        </View>
      </CustomModal>

      <CustomModal open={modalPermission} onClose={onClosePermission}>
        <View>
          <Text style={styles.modalTitle}>⚠️ Permission requise</Text>
          <Text style={styles.modalMessage}>Pour utiliser la caméra, veuillez autoriser l’accès dans les paramètres.</Text>
          <TouchableOpacity style={styles.button} onPress={requestPermission}>
            <Text style={styles.buttonText}>Accorder la permission</Text>
          </TouchableOpacity>
        </View>
      </CustomModal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 32,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleContainter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 40,
    fontWeight: 800,
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    width: 296,
    color: '#fff',
    fontSize: 14,
    fontWeight: 500,
    textAlign: 'center',
  },
  imageContainer: {
    flex: 2,
    alignItems: 'center',
    position: 'relative',
    width: '100%',
  },
  button: {
    fontSize: 16,
    backgroundColor: '#ffcf5e',
    borderRadius: 16,
    paddingVertical: 28,
    paddingHorizontal: 32,
    width: '100%',
    marginTop: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    backgroundColor: 'transparent',
    margin: 64,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    color: '#FFF',
  },
  modalMessage: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 16,
    color: '#FFF',
  },
});
