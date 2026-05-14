import { useEffect, useState } from "react"
import ZborService from "../../services/pjevackiAnsambli/ZborService"
import { Button, Table } from "react-bootstrap"
import { GrValidate } from "react-icons/gr"
import { Link, useNavigate } from "react-router-dom"
import { RouteNames } from "../../constants"

export default function ZborPregled(){
    const navigate = useNavigate()
    const [zborovi, setZborovi] = useState([])

    useEffect(()=>{ ucitajZborove() },[])

    async function ucitajZborove() {
        await ZborService.get().then((odgovor)=>{ setZborovi(odgovor.data) })
    }

    async function obrisi(sifra) {
        if(!confirm('Sigurno obrisati zbor?')) return
        await ZborService.obrisi(sifra)
        ucitajZborove()
    }

    return(
        <>
        <Link to={RouteNames.ZBOROVI_NOVI} className="btn btn-success w-100 my-3">
            Dodaj novi zbor
        </Link>
        <Table striped bordered hover>
            <thead>
                <tr>
                    <th>Naziv zbora</th>
                    <th>Datum osnivanja</th>
                    <th>Dirigentica</th>
                    <th>Kodirigentica</th>
                    <th>Glasovi</th>
                    <th>Aktivan</th>
                    <th>Akcija</th>
                </tr>
            </thead>
            <tbody>
                {zborovi && zborovi.map((zbor)=>(
                    <tr key={zbor.sifra}>
                        <td className="lead">{zbor.naziv}</td>
                        <td>{zbor.datumOsnivanja}</td>
                        <td>{zbor.dirigentica}</td>
                        <td>{zbor.kodirigentica}</td>
                        <td>{zbor.glasovi}</td>
                        <td style={{textAlign: 'center'}}>
                            <GrValidate size={25} color={zbor.aktivan ? 'green' : 'red'} />
                        </td>
                        <td>
                            <Button onClick={()=>{navigate(`/zborovi/${zbor.sifra}`)}}>
                                Promjeni
                            </Button>
                            &nbsp;&nbsp;
                            <Button variant="danger" onClick={()=>{obrisi(zbor.sifra)}}>
                                Obriši
                            </Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </Table>
        </>
    )
}
