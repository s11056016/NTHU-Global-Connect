export type UserRole = 'international_student' | 'taiwanese_student' | 'admin';
export type PostCategory = 'Daily Life'|'Study'|'Cultural Adaptation'|'Language Exchange'|'Friends'|'Campus Activities'|'Culture Sharing'|'Help';
export interface User {id:string;displayName:string;email:string;role:UserRole;homeCountry:string;currentCityTaiwan:string;languages:string[];interests:string[];bio?:string;showOnCountryExplorer:boolean;createdAt:string}
export interface Post {id:string;authorId:string;title:string;content:string;category:PostCategory;originalLanguage:string;allowTranslation:boolean;likes:number;approvedForRag:boolean;createdAt:string;updatedAt:string}
export interface Comment {id:string;postId:string;authorId:string;content:string;originalLanguage:string;createdAt:string}
export interface Report {id:string;targetType:'post'|'comment';targetId:string;reason:string;status:'pending'|'resolved';createdAt:string}
export interface KnowledgeDocument {id:string;title:string;filename:string;content:string;sourceType:'official'|'community';updatedAt:string}
