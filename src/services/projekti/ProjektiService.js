import { projekti } from "./ProjektiPodaci";

async function get(){ return {data: [...projekti]} }
async function getBySifra(sifra){ return {data: projekti.find(p => p.sifra === parseInt(sifra))} }
async function dodaj(projekt){
    projekt.sifra = projekti.length === 0 ? 1 : projekti[projekti.length-1].sifra + 1
    projekti.push(projekt)
}
async function promjeni(sifra, projekt){
    const i = projekti.findIndex(p => p.sifra === parseInt(sifra))
    projekti[i] = {...projekti[i], ...projekt}
}
async function obrisi(sifra){
    projekti.splice(projekti.findIndex(p => p.sifra === parseInt(sifra)), 1)
}
export default{ get, getBySifra, dodaj, promjeni, obrisi }
