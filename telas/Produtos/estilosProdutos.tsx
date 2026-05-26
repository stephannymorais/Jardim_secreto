import { StyleSheet, Dimensions } from "react-native";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

const estilosProdutos = StyleSheet.create({
    card: {
        width: "90%",
        margin: 8,
        alignSelf: "center",
        borderWidth: 2,
        borderColor: "#000000",
        backgroundColor: "#000000",
    },
    imagem: {
        height: 200,
    },
    nomeProduto: {
        fontWeight: "bold",
        fontSize: 18,
        color: "#000000",
        marginBottom: 8,
    },
    descProduto: {
        fontSize: 14,
        color: "#0a0a0a",
        marginBottom: 12,
    },
    botao: {
        backgroundColor: "#D12B64",
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 6,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },
    textoBotao: {
        color: "#000000",
        fontWeight: "600",
        fontSize: 12,
    },
    modalContainer: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.7)",
        justifyContent: "center",
        alignItems: "center",
    },
    modal: {
        backgroundColor: "#ffffff",
        borderRadius: 12,
        padding: 20,
        width: "85%",
        maxHeight: "80%",
        alignItems: "center",
    },
    container: {
        height: 300,
        width: "100%",
        marginVertical: 16,
    },
    page: {
        width: windowWidth,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 30,
    },
    imagemSlider: {
        width: "100%",
        height: 300,
    },
    imagemModal: {
        width: "100%",
        height: 250,
        marginBottom: 12,
    },
});

export default estilosProdutos;
