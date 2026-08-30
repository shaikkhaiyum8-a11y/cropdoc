import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface DiseaseInfo {
    recommendations: Array<string>;
    visualCue: string;
    disease: Disease;
    symptoms: Array<string>;
    treatments: Array<string>;
    confidence: number;
    visualDiagnosis: string;
}
export interface DiseaseDetectionInput {
    diseaseId: string;
    confidence: number;
}
export interface Disease {
    id: string;
    crop: Crop;
    recommendations: Array<string>;
    name: string;
    symptoms: Array<string>;
    treatments: Array<string>;
    prevention: Array<string>;
}
export interface DiseaseInput {
    id: string;
    crop: Crop;
    recommendations: Array<string>;
    name: string;
    symptoms: Array<string>;
    treatments: Array<string>;
    prevention: Array<string>;
}
export interface IdentificationResult {
    diseaseId: string;
    recommendations: Array<string>;
    visualCue: string;
    diseaseInfo: DiseaseInfo;
    symptoms: Array<string>;
    confidence: number;
    visualDiagnosis: string;
}
export interface DiseaseResult {
    disease?: Disease;
    confidence: number;
}
export interface IdentificationInput {
    diseaseId: string;
    recommendations: Array<string>;
    visualCue: string;
    diseaseInfo: DiseaseInfo;
    symptoms: Array<string>;
    confidence: number;
    visualDiagnosis: string;
}
export interface DiseaseDetection {
    diseaseId: string;
    confidence: number;
}
export interface DiseaseInfoInput {
    recommendations: Array<string>;
    visualCue: string;
    disease: Disease;
    symptoms: Array<string>;
    treatments: Array<string>;
    confidence: number;
    visualDiagnosis: string;
}
export enum Crop {
    rice = "rice",
    millet = "millet",
    tomato = "tomato",
    nonCrop = "nonCrop",
    wheat = "wheat"
}
export interface backendInterface {
    confirmId(input: DiseaseDetectionInput): Promise<DiseaseDetection>;
    findDisease(diseaseId: string): Promise<Disease | null>;
    getAllDiseases(): Promise<Array<Disease>>;
    getDisease(id: string): Promise<Disease>;
    getDiseaseInfo(input: DiseaseInfoInput): Promise<DiseaseInfo>;
    getIdentificationResult(input: IdentificationInput): Promise<IdentificationResult>;
    identifyDisease(path: string): Promise<DiseaseResult>;
    updateDisease(input: DiseaseInput): Promise<void>;
}
