import { zborovi } from "./ZborPodaci";

async function get(){ return {data: [...zborovi]} }
async function getBySifra(sifra){ return {data: zborovi.find(z => z.sifra === parseInt(sifra))} }
async function dodaj(zbor){
    zbor.sifra = zborovi.length === 0 ? 1 : zborovi[zborovi.length-1].sifra + 1
    zborovi.push(zbor)
}
async function promjeni(sifra, zbor){
    const i = zborovi.findIndex(z => z.sifra === parseInt(sifra))
    zborovi[i] = {...zborovi[i], ...zbor}
}
async function obrisi(sifra){
    zborovi.splice(zborovi.findIndex(z => z.sifra === parseInt(sifra)), 1)
}
export default{ get, getBySifra, dodaj, promjeni, obrisi }
