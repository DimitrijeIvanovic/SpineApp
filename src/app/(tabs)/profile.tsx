import { useContext } from "react";
import { Button } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { addBook, type NewBook } from "../../../supabase/books";
import { AuthContext } from "../../context/AuthContext";

export default function Profile() {
  const { signOut } = useContext(AuthContext);
  const onAddTestBook = async () => {
    const testBook: NewBook = {
      isbn: null,
      title: "Count of Monte Cristo",
      author: "Alexandre Dumas",
      cover_url: null,
      total_pages: null,
      current_page: 0,
      status: "to_read",
      finished_at: null,
    };
    try {
      await addBook(testBook);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <SafeAreaView>
      <Button title="Sign Out" onPress={signOut} />
      <Button title="Add Book" onPress={onAddTestBook}></Button>
    </SafeAreaView>
  );
}
