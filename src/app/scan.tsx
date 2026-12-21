import SearchResultCard from "@/components/SearchResultCard";
import { BooksContext } from "@/context/BooksContext";
import {
  type OpenLibraryDoc,
  searchBooks,
  toNewBook,
} from "@/services/openLibrary";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useContext, useState } from "react";
import { ActivityIndicator, Alert, Button, Text, View } from "react-native";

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
    return <ActivityIndicator />;
  }

  if (!permission.granted) {
    return (
      <View>
        {permission.canAskAgain ? (
          <>
            <Text>You need the camera if you want to scan barcodes!</Text>
            <Button title="Allow camera" onPress={requestPermission} />
          </>
        ) : (
          <Text>
            Camera permission has been denied, turn it on in settings to enable
            it!
          </Text>
        )}
      </View>
    );
  }

  return (
    <View>
      <CameraView
        style={{ height: 300 }}
        facing="back"
        barcodeScannerSettings={{ barcodeTypes: ["ean13"] }}
        onBarcodeScanned={!scanned ? handleBarcodeScanned : undefined}
      />

      {loading && <ActivityIndicator />}
      {error && <Text>{error}</Text>}
      {result && (
        <SearchResultCard result={result} onAdd={handleAdd} added={added} />
      )}
      {scanned && !loading && (
        <Button title="Scan again" onPress={handleScanAgain} />
      )}
    </View>
  );
};

export default Scan;
