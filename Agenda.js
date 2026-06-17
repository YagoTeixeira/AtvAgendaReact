import {View, Text} from "react-native";

export default function Agenda({data, horario, local, vagas, inscricao}) {
    return (
        <View >
            <Text>Data: {data}</Text>
            <Text>Horário: {horario}</Text>
            <Text>Local: {local}</Text>
            <Text>Vagas: {vagas}</Text>
            <Text style={vagas === 0 ? {fontSize: 15,
                    backgroundColor: "lightcoral",
                    color: "white",
                    padding: 3,
                    borderRadius: 8,
                    textAlign: "center",
                    justifyContent: "center",
                    marginTop: 10} : {fontSize: 15,
                backgroundColor: "lightgreen",
                color: "white",
                padding: 3,
                borderRadius: 8,
                textAlign: "center",
                justifyContent: "center",
                marginTop: 10}
                }
            >
            Inscrição: {inscricao}</Text>
        </View>
    )
}

