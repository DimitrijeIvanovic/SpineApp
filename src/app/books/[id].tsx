import StarRating from "@/components/StarRating";
import StatusPicker from "@/components/StatusPicker";
import { BooksContext } from "@/context/BooksContext";
import { SettingsContext } from "@/context/SettingsContext";
import * as ImagePicker from "expo-image-picker";
import {
  Link,
  router,
  Stack,
  useFocusEffect,
  useLocalSearchParams,
} from "expo-router";
import { useCallback, useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Button,
  Image,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { getReview } from "../../../supabase/reviews";
import { uploadCover } from "../../../supabase/storage";
import type { BookStatus, Review } from "../../../types/types";

const BookDetail = () => {
  const { books, loading, updateBookInLibrary, deleteBookFromLibrary } =
    useContext(BooksContext);
  const { settings, toggleFavorite, addRecentlyViewed } =
    useContext(SettingsContext);
  const { id } = useLocalSearchParams<{ id: string }>();
  const bookId = Number(id);
  const book = books.find((b) => b.id === bookId);
  const [pageInput, setPageInput] = useState<string>("");
  const [review, setReview] = useState<Review | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);

  useFocusEffect(
    useCallback(() => {
      const loadReview = async () => {
        try {
          const reviewResult = await getReview(bookId);
          setReview(reviewResult);
        } catch (e) {
          if (e instanceof Error) {
            Alert.alert(e.message);
          } else {
            Alert.alert("Something went wrong, try again.");
          }
        }
      };
      loadReview();
    }, [bookId]),
  );

  useEffect(() => {
    addRecentlyViewed(bookId);
  }, [bookId]);

  useEffect(() => {
    if (!book) {
      return;
    }
    setPageInput(String(book.current_page));
  }, [book?.current_page]);

  if (loading) {
    return <ActivityIndicator />;
  }

  if (!book) {
    return <Text>Book not found.</Text>;
  }

  const handleSavePage = () => {
    if (pageInput.trim() === "") {
      Alert.alert("Please enter a page number");
      return;
    }

    const page = Number(pageInput);
    if (!Number.isInteger(page)) {
      Alert.alert("Must be a valid number");
      return;
    }
    savePage(page);
  };

  const handleStatusChange = async (newBookStatus: BookStatus) => {
    const message = await updateBookInLibrary(bookId, {
      status: newBookStatus,
      finished_at: newBookStatus === "read" ? new Date().toISOString() : null,
    });

    if (message) {
      Alert.alert(message);
    }
  };

  const savePage = async (newPage: number) => {
    if (newPage < 0) {
      Alert.alert("Page can't be negative.");
      return;
    }
    if (book.total_pages && newPage > book.total_pages) {
      Alert.alert(`This book only has ${book.total_pages} pages`);
      return;
    }

    const message = await updateBookInLibrary(bookId, {
      current_page: newPage,
    });
    if (message) {
      Alert.alert(message);
    }
  };

  const isFavorite: boolean = settings.favoriteBookIds.includes(bookId);

  const handleChangeCover = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [2, 3],
      quality: 0.7,
    });

    if (result.canceled) {
      return;
    }

    const uri = result.assets[0].uri;
    setUploading(true);
    try {
      const coverUrl = await uploadCover(bookId, uri);
      const message = await updateBookInLibrary(bookId, {
        cover_url: coverUrl,
      });

      if (message) {
        Alert.alert(message);
      }
    } catch (e) {
      if (e instanceof Error) {
        Alert.alert(e.message);
      } else {
        Alert.alert("Something went wrong, please try again.");
      }
    } finally {
      setUploading(false);
    }
  };

  const confirmDelete = async () => {
    const message = await deleteBookFromLibrary(bookId);
    if (message) {
      Alert.alert(message);
      return;
    }
    router.back();
  };

  const handleDelete = () => {
    Alert.alert(
      "Delete book",
      `Are you sure you want to delete "${book.title}"?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: confirmDelete },
      ],
    );
  };

  return (
    <View>
      <Stack.Screen options={{ title: book.title }} />
      {book.cover_url ? (
        <Image
          source={{ uri: book.cover_url }}
          style={{ height: 180, width: 120 }}
        />
      ) : (
        <View style={{ height: 180, width: 120, backgroundColor: "gray" }}>
          <Text>No Cover</Text>
        </View>
      )}

      <Button
        title="Change cover"
        onPress={handleChangeCover}
        disabled={uploading}
      />
      {uploading && <ActivityIndicator />}

      <Text>Title: {book.title}</Text>
      <Pressable onPress={() => toggleFavorite(bookId)}>
        <Text>{isFavorite ? "♥" : "♡"}</Text>
      </Pressable>
      <Text>Author: {book.author}</Text>
      <Text>Pages: {book.total_pages ?? "Unknown"}</Text>
      <Text>ISBN: {book.isbn ?? "Unknown"}</Text>
      <StatusPicker currentStatus={book.status} onChange={handleStatusChange} />

      {book.total_pages ? (
        <Text>
          {book.current_page}/{book.total_pages}
        </Text>
      ) : (
        <Text>{book.current_page}</Text>
      )}

      <Button title="-" onPress={() => savePage(book.current_page - 1)} />
      <TextInput
        value={pageInput}
        onChangeText={setPageInput}
        keyboardType="number-pad"
      />
      <Button title="+" onPress={() => savePage(book.current_page + 1)} />
      <Button title="Save" onPress={handleSavePage} />
      {review ? (
        <>
          <StarRating rating={review.rating} onRate={() => {}} />
          <Text>{review.text}</Text>
          <Link href={{ pathname: "/books/[id]/review", params: { id } }}>
            Edit review
          </Link>
        </>
      ) : (
        <Link href={{ pathname: "/books/[id]/review", params: { id } }}>
          Write review
        </Link>
      )}

      <Button title="Delete book" onPress={handleDelete} />
    </View>
  );
};

export default BookDetail;
