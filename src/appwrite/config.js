import { Client, Databases,TablesDB, ID , Query, Storage } from "appwrite";
import {conf} from "../conf/conf";

export class AppwriteService{
    client = new Client()
    databases;
    storage;
    tables;

    constructor (){
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId)
        this.databases = new Databases(this.client)
        this.storage = new Storage(this.client)
        this.tables = new TablesDB(this.client)
    }

    async addPost({userId, featuredImage, title,slug,status, content}){
        try {
            return await this.tables.createRow(
            conf.appwriteDatabaseId,
            conf.appwriteCollectionId,
            slug,
            {
                userId,
                featuredImage,
                title,
                content,
                status
            }
        )
        } catch (error) {
            throw error
        }
    }

    async getPost(slug){
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            )
        } catch (error) {
            throw error
        }
    }
    async updatePost(slug,{title,content, status, featuredImage, userId}){
        try {
            return await this.databases.updateDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    userId,
                    status
                }
            )
        } catch (error) {
            throw error
        }
    }

    async listPosts(queries = [Query.equal("status", "active")]){
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                queries
            )
        } catch (error) {
            throw error
        }
    }
    async deletePost(slug){
        try {
            await this.databases.deletePost(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            )
        } catch (error) {
            throw error
        }
    }



    async uploadFile(file){
        try {
            return await this.storage.createFile(
                conf.appwriteStorageId,
                ID.unique(),
                file
            )
        } catch (error) {
            throw error
        }
    }

    async deleteFile(fileId){
        try {
            return await this.storage.deleteFile(
                conf.appwriteStorageId,
                fileId
            )
        } catch (error) {
            throw error
        }
    }

    getFilePreview(fileId){
        try {
            return this.storage.getFileView(
                conf.appwriteStorageId,
                fileId
            )
        } catch (error) {
            throw error
        }
    }
}

const appwriteService = new AppwriteService()

export default appwriteService;