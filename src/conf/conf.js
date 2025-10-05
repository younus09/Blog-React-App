export const conf ={
    appwriteUrl: String(import.meta.env.VITE_APPWRITE_URL),
    appwriteProjectId: String(import.meta.env.VITE_APPWRITE_POJECTID),
    appwriteDatabaseId: String(import.meta.env.VITE_APPWRITE_DATABASEID),
    appwriteCollectionId : String(import.meta.env.VITE_APPWRITE_COLLECTIONID),
    appwriteStorageId: String(import.meta.env.VITE_APPWRITE_STORAGEID),
    tinyMceKey : String(import.meta.env.VITE_TINYMCE_KEY)
}