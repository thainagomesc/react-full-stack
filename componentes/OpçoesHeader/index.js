import styled from 'styled-components'

const Opcoes = styled.li`
    font-size: 16px;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    height: 100%;
    padding: 0 5px;
    cursor: pointer;
    min-width: 120px;
`

const opcoes = styled.ul`
    display: flex;
`
const textoOpcoes = ['CATEGORIAS', 'FAVORITOS', 'MINHA ESTANTE']

function OpcoesHeader() {
    return (
     <Opcoes>
        { textoOpcoes.map ( (texto) => (
            <Opcoes><p>{texto}</p></Opcoes>
        ) ) }
    </Opcoes>
    )
}

export default OpcoesHeader