import AppButton from "@/components/AppButton";
import SearchResultCard from "@/components/SearchResultCard";
import { COLORS } from "@/constants/colors";
import { BooksContext } from "@/context/BooksContext";
import {
  type OpenLibraryDoc,
  searchBooks,
  toNewBook,
} from "@/services/openLibrary";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useContext, useState } from "react";
import { ActivityIndicator, Alert, Text, View } from "react-native";

const Scan = () => {
  const [permission, requestPermission] = useCameraPermissions();
  const { addBookToLibrary } = useContext(BooksContext);
  const [scanned, setScanned] = useState<boolean>(false);
  const [result, setResult] = useState<OpenLibraryDoc | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState<boolean>(false);

  const handleBarcodeScanned = async ({ data }: { data: string }) => {
    setScanned(true);
    setLoading(true);
    setError(null);
    try {
      const books = await searchBooks(`isbn:${data}`);
      if (books.length === 0) {
        setError("No book found for this barcode.");
        return;
      }
      setResult(books[0]);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("Something went wrong, please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleScanAgain = () => {
    setScanned(false);
    setResult(null);
    setError(null);
    setAdded(false);
  };

  const handleAdd = async () => {
    if (result === null) {
      return;
    }
    const book = toNewBook(result);
    const message = await addBookToLibrary(book);

    if (message) {
      Alert.alert("Could not add book", message);
      return;
    }
    setAdded(true);
  };

  if (!permission) {
    return (
      <View className="flex-1 items-center justify-center bg-paper">
        <ActivityIndicator color={COLORS.accent} />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View className="flex-1 justify-center gap-4 bg-paper p-6">
        {permission.canAskAgain ? (
          <>
            <Text className="text-center text-base text-ink">
              You need the camera if you want to scan barcodes!
            </Text>
            <AppButton title="Allow camera" onPress={requestPermission} />
          </>
        ) : (
          <Text className="text-center text-base text-ink">
            Camera permission has been denied, turn it on in settings to enable
            it!
          </Text>
        )}
      </View>
    );
  }

  return (
    <View className="flex-1 gap-4 bg-paper p-4">
      <View className="overflow-hidden rounded-2xl">
        <CameraView
          style={{ height: 300 }}
          facing="back"
          barcodeScannerSettings={{ barcodeTypes: ["ean13"] }}
          onBarcodeScanned={!scanned ? handleBarcodeScanned : undefined}
        />
      </View>
      <Text className="text-center text-sm text-muted">
        Point the camera at the barcode on the back of a book.
      </Text>

      {loading && <ActivityIndicator color={COLORS.accent} />}
      {error && <Text className="text-center text-danger">{error}</Text>}
      {result && (
        <SearchResultCard result={result} onAdd={handleAdd} added={added} />
      )}
      {scanned && !loading && (
        <AppButton
          title="Scan again"
          variant="secondary"
          onPress={handleScanAgain}
        />
      )}
    </View>
  );
};

export default Scan;
