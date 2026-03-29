import React, { useEffect, useMemo, useState } from 'react';
import { Alert, Image, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { Button, HelperText, Text, TextInput } from 'react-native-paper';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import * as ImagePicker from 'expo-image-picker';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useFeedEntriesContext } from '../hooks/FeedEntriesContext';
import { RootStackParamList } from '../types/navigation';
import { FeedEntry } from '../types/FeedEntry';
import { formatDate, formatDateTime, formatTime } from '../utils/date';

type Props = NativeStackScreenProps<RootStackParamList, 'FeedEdit'>;

export const FeedEditScreen = ({ navigation, route }: Props) => {
  const { entries, addEntry, editEntry, isLoading } = useFeedEntriesContext();
  const entryId = route.params?.entryId;
  const existingEntry = useMemo(
    () => entries.find((item) => item.id === entryId),
    [entries, entryId]
  );

  const [title, setTitle] = useState(existingEntry?.title ?? '');
  const [description, setDescription] = useState(existingEntry?.description ?? '');
  const [photoUri, setPhotoUri] = useState<string | null>(existingEntry?.photoUri ?? null);
  const [dateTime, setDateTime] = useState<Date>(
    existingEntry ? new Date(existingEntry.dateTime) : new Date()
  );
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  useEffect(() => {
    if (existingEntry) {
      setTitle(existingEntry.title);
      setDescription(existingEntry.description);
      setPhotoUri(existingEntry.photoUri);
      setDateTime(new Date(existingEntry.dateTime));
    }
  }, [existingEntry]);

  useEffect(() => {
    if (!existingEntry && entryId && !isLoading) {
      navigation.goBack();
    }
  }, [existingEntry, entryId, isLoading, navigation]);

  const isEditing = Boolean(existingEntry);

  const handleDateChange = (_event: DateTimePickerEvent, selected?: Date) => {
    setShowDatePicker(false);
    if (selected) {
      const next = new Date(dateTime);
      next.setFullYear(selected.getFullYear(), selected.getMonth(), selected.getDate());
      setDateTime(next);
    }
  };

  const handleTimeChange = (_event: DateTimePickerEvent, selected?: Date) => {
    setShowTimePicker(false);
    if (selected) {
      const next = new Date(dateTime);
      next.setHours(selected.getHours(), selected.getMinutes());
      setDateTime(next);
    }
  };

  const requestPermission = async (type: 'camera' | 'gallery') => {
    if (type === 'camera') {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      return status === 'granted';
    }
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    return status === 'granted';
  };

  const handlePickImage = async (source: 'camera' | 'gallery') => {
    const granted = await requestPermission(source);
    if (!granted) {
      Alert.alert('Permission needed', 'Please allow access to use this feature.');
      return;
    }

    const result =
      source === 'camera'
        ? await ImagePicker.launchCameraAsync({
            mediaTypes: ['images'],
            quality: 0.7,
            allowsEditing: true,
          })
        : await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            quality: 0.7,
            allowsEditing: true,
          });

    if (!result.canceled && result.assets.length > 0) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    const trimmedTitle = title.trim();
    const finalTitle = trimmedTitle.length > 0 ? trimmedTitle : formatDateTime(dateTime);
    const trimmedDescription = description.trim();
    const normalizedDescription = trimmedDescription.length > 0 ? trimmedDescription : null;
    const payload: Omit<FeedEntry, 'id'> = {
      title: finalTitle,
      // Keep optional fields null when empty to match DB schema expectations.
      description: normalizedDescription,
      photoUri,
      dateTime: dateTime.toISOString(),
    };

    if (isEditing && existingEntry) {
      await editEntry({ id: existingEntry.id, ...payload });
    } else {
      await addEntry(payload);
    }

    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TextInput
        label="Title"
        value={title}
        onChangeText={setTitle}
        mode="outlined"
      />
      <HelperText type="info" visible={!title.trim().length}>
        Title is required. If left empty, we will use the date and time instead.
      </HelperText>
      <TextInput
        label="Description"
        value={description}
        onChangeText={setDescription}
        mode="outlined"
        multiline
        numberOfLines={4}
      />
      <View style={styles.dateRow}>
        <Button mode="outlined" onPress={() => setShowDatePicker(true)}>
          {formatDate(dateTime)}
        </Button>
        <Button mode="outlined" onPress={() => setShowTimePicker(true)}>
          {formatTime(dateTime)}
        </Button>
      </View>
      {showDatePicker ? (
        <DateTimePicker
          value={dateTime}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          onChange={handleDateChange}
        />
      ) : null}
      {showTimePicker ? (
        <DateTimePicker
          value={dateTime}
          mode="time"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleTimeChange}
        />
      ) : null}
      <View style={styles.photoActions}>
        <Button mode="outlined" onPress={() => handlePickImage('camera')}>
          Take photo
        </Button>
        <Button mode="outlined" onPress={() => handlePickImage('gallery')}>
          Choose photo
        </Button>
      </View>
      {photoUri ? (
        <View style={styles.photoPreview}>
          <Image source={{ uri: photoUri }} style={styles.photo} />
          <Button mode="text" onPress={() => setPhotoUri(null)}>
            Remove photo
          </Button>
        </View>
      ) : null}
      <Button mode="contained" onPress={handleSave} style={styles.saveButton}>
        {isEditing ? 'Save changes' : 'Save entry'}
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 16,
  },
  dateRow: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  photoActions: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  photoPreview: {
    gap: 8,
  },
  photo: {
    width: '100%',
    height: 240,
    borderRadius: 16,
  },
  saveButton: {
    marginTop: 8,
  },
});
