import AppButton from "@/components/AppButton";
import StarRating from "@/components/StarRating";
import StatusPicker from "@/components/StatusPicker";
import { COLORS } from "@/constants/colors";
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
  Image,
  Pressable,
  ScrollView,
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
    return (
      <View className="flex-1 items-center justify-center bg-paper">
        <ActivityIndicator color={COLORS.accent} />
      </View>
    );
  }

  if (!book) {
    return (
      <View className="flex-1 items-center justify-center bg-paper">
        <Text className="text-base text-muted">Book not found.</Text>
      </View>
    );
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
    <ScrollView
      className="flex-1 bg-paper"
      contentContainerClassName="gap-4 p-4 pb-12"
      automaticallyAdjustKeyboardInsets
    >
      <Stack.Screen options={{ title: book.title }} />

      <View className="flex-row gap-4">
        <View className="gap-2">
          {book.cover_url ? (
            <Image
              source={{ uri: book.cover_url }}
              className="h-44 w-28 rounded-lg"
            />
          ) : (
            <View className="h-44 w-28 items-center justify-center rounded-lg bg-line">
              <Text className="text-xs text-muted">No Cover</Text>
            </View>
          )}
          <AppButton
            title="Change cover"
            variant="secondary"
            size="sm"
            onPress={handleChangeCover}
            disabled={uploading}
          />
          {uploading && <ActivityIndicator color={COLORS.accent} />}
        </View>

        <View className="flex-1 gap-1.5">
          <View className="flex-row items-start gap-2">
            <Text className="flex-1 text-xl font-bold text-ink">
              Title: {book.title}
            </Text>
            <Pressable onPress={() => toggleFavorite(bookId)} hitSlop={8}>
              <Text className="text-3xl text-accent">
                {isFavorite ? "♥" : "♡"}
              </Text>
            </Pressable>
          </View>
          <Text className="text-base text-ink">Author: {book.author}</Text>
          <Text className="text-sm text-muted">
            Pages: {book.total_pages ?? "Unknown"}
          </Text>
          <Text className="text-sm text-muted">
            ISBN: {book.isbn ?? "Unknown"}
          </Text>
        </View>
      </View>

      <View className="gap-3 rounded-2xl bg-card p-4 shadow-sm">
        <Text className="text-xs font-semibold uppercase tracking-wider text-muted">
          Status
        </Text>
        <StatusPicker
          currentStatus={book.status}
          onChange={handleStatusChange}
        />
      </View>

      <View className="gap-3 rounded-2xl bg-card p-4 shadow-sm">
        <Text className="text-xs font-semibold uppercase tracking-wider text-muted">
          Progress
        </Text>
        {book.total_pages ? (
          <Text className="text-2xl font-bold text-ink">
            {book.current_page}/{book.total_pages}
          </Text>
        ) : (
          <Text className="text-2xl font-bold text-ink">
            {book.current_page}
          </Text>
        )}

        <View className="flex-row items-center gap-2">
          <AppButton
            title="-"
            variant="secondary"
            size="sm"
            onPress={() => savePage(book.current_page - 1)}
          />
          <TextInput
            className="flex-1 rounded-xl border border-line bg-paper h-10 px-3 text-center text-[16px] text-ink"
            value={pageInput}
            onChangeText={setPageInput}
            keyboardType="number-pad"
          />
          <AppButton
            title="+"
            variant="secondary"
            size="sm"
            onPress={() => savePage(book.current_page + 1)}
          />
          <AppButton title="Save" size="sm" onPress={handleSavePage} />
        </View>
      </View>

      <View className="gap-3 rounded-2xl bg-card p-4 shadow-sm">
        <Text className="text-xs font-semibold uppercase tracking-wider text-muted">
          Review
        </Text>
        {review ? (
          <>
            <StarRating rating={review.rating} onRate={() => {}} />
            <Text className="text-base leading-6 text-ink">{review.text}</Text>
            <Link
              href={{ pathname: "/books/[id]/review", params: { id } }}
              style={{ color: COLORS.accent, fontWeight: "600" }}
            >
              Edit review
            </Link>
          </>
        ) : (
          <Link
            href={{ pathname: "/books/[id]/review", params: { id } }}
            style={{ color: COLORS.accent, fontWeight: "600" }}
          >
            Write review
          </Link>
        )}
      </View>

      <AppButton title="Delete book" variant="danger" onPress={handleDelete} />
    </ScrollView>
  );
};

export default BookDetail;
