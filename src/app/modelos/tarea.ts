export interface Tarea {
    id: number;
    estado: boolean;
    data: Array<string | number | boolean | { unique: string; positiveValues: string }>;
}