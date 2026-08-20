import { Carro } from './Carro';

describe('Modelo Carro', () => {
    it('Deve criar um carro corretamente com nome e tipo', () => {
        const nomeDoCarro = 'Fusca';
        const tipoDoCarro = 'Sedan';

        const carro = new Carro(1, nomeDoCarro, tipoDoCarro);
        expect(carro.nome).toBe('Fusca');
        expect(carro.tipo).toBe('Sedan');
        expect(carro.id).toBeNull();
    });
});