import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import ZborService from "../../services/pjevackiAnsambli/ZborService"
import { Button, Col, Form, Row } from "react-bootstrap"
import { RouteNames } from "../../constants"

export default function ZborPromjena(){
    const navigate = useNavigate()
    const params = useParams()
    const [zbor, setZbor] = useState({})
    const [aktivan, setAktivan] = useState(false)

    useEffect(()=>{
        ZborService.getBySifra(params.sifra).then((odgovor)=>{
            setZbor(odgovor.data)
            setAktivan(odgovor.data.aktivan)
        })
    },[])

    async function promjeni(zbor) {
        await ZborService.promjeni(params.sifra, zbor).then(()=>{ navigate(RouteNames.ZBOROVI) })
    }

    function odradiSubmit(e){
        e.preventDefault()
        const p = new FormData(e.target)
        promjeni({
            naziv: p.get('naziv'),
            datumOsnivanja: p.get('datumOsnivanja'),
            dirigentica: p.get('dirigentica'),
            kodirigentica: p.get('kodirigentica'),
            glasovi: p.get('glasovi'),
            aktivan: aktivan
        })
    }

    return(
        <>
            <h3>Promjena zbora</h3>
            <Form onSubmit={odradiSubmit}>
                <Form.Group controlId="naziv">
                    <Form.Label>Naziv zbora</Form.Label>
                    <Form.Control type="text" name="naziv" required defaultValue={zbor.naziv}/>
                </Form.Group>
                <Form.Group controlId="datumOsnivanja">
                    <Form.Label>Datum osnivanja</Form.Label>
                    <Form.Control type="date" name="datumOsnivanja" defaultValue={zbor.datumOsnivanja}/>
                </Form.Group>
                <Form.Group controlId="dirigentica">
                    <Form.Label>Dirigentica</Form.Label>
                    <Form.Control type="text" name="dirigentica" defaultValue={zbor.dirigentica}/>
                </Form.Group>
                <Form.Group controlId="kodirigentica">
                    <Form.Label>Kodirigentica</Form.Label>
                    <Form.Control type="text" name="kodirigentica" defaultValue={zbor.kodirigentica}/>
                </Form.Group>
                <Form.Group controlId="glasovi">
                    <Form.Label>Glasovi</Form.Label>
                    <Form.Control type="text" name="glasovi" defaultValue={zbor.glasovi}/>
                </Form.Group>
                <Form.Group controlId="aktivan">
                    <Form.Check label="Aktivan" name="aktivan" checked={aktivan} onChange={(e)=>setAktivan(e.target.checked)}/>
                </Form.Group>
                <Row className="mt-4">
                    <Col><Link to={RouteNames.ZBOROVI} className="btn btn-danger">Odustani</Link></Col>
                    <Col><Button type="submit" variant="success">Promjeni zbor</Button></Col>
                </Row>
            </Form>
        </>
    )
}
