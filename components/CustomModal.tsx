import { AntDesign } from '@expo/vector-icons';
import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
  open: boolean;
  onClose: () => void;
  children?: React.ReactNode;
};

const CustomModal = ({ open, onClose, children }: Props) => {
  const handleOnRequestClose = () => {
    onClose();
  };

  return (
    <Modal visible={open} animationType="slide" transparent onRequestClose={handleOnRequestClose}>
      <View style={styles.container}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.modalHeaderCloseText}>
                <AntDesign name="close" size={24} color="white" />
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.modalContent}>{children}</View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#15151b',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    width: '100%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  modalHeaderCloseText: {
    color: 'white',
    paddingLeft: 5,
    paddingRight: 5,
  },
});

export default CustomModal;
