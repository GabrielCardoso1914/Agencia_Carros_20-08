export class Carro{
    id: number | any;
    nome: String;
    tipo: String;
    constructor(id:number, nome:string, tipo:string){
        this.id = id;
        this.nome = nome;
        this.tipo = tipo;
    }
}