import { db } from "@/firebaseConfig";
import { collection, getDocs } from "firebase/firestore";


const getCollectionData = async <T extends object = Record<string, unknown>>(
  collectionName: string
): Promise<Array<T & { id: string }>> => {
  try {
    const querySnapshot = await getDocs(collection(db, collectionName));
    const dataList = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...(doc.data() as T)
    }));
    return dataList;
  } catch (error) {
    console.error("Error fetching collection: ", error);
    throw error;
  }
};

export {
    getCollectionData
} ;
