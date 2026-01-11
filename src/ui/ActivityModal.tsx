import { findByProps } from "@vendetta/metro";
import { Clipboard } from "../lib/modules";
import { getRawActivity } from "../lib/utils";

const { React } = findByProps("React");
const { View, Text, ScrollView, TouchableOpacity, StyleSheet } = findByProps("View", "Text", "ScrollView", "TouchableOpacity", "StyleSheet");
const { Modal } = findByProps("Modal"); // Or use a navigation push? usually Modal for simple things
// Actually, Vendetta usually uses 'Forms' or specific UI components. 
// For now, I'll generate a simple RN view.

// Styles
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.8)",
        justifyContent: "center",
        padding: 20
    },
    content: {
        backgroundColor: "#2b2d31", // Discord dark
        borderRadius: 8,
        padding: 16,
        maxHeight: "80%"
    },
    header: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#fff",
        marginBottom: 10
    },
    codeBlock: {
        backgroundColor: "#1e1f22",
        padding: 10,
        borderRadius: 4
    },
    code: {
        fontFamily: "monospace",
        color: "#ddd",
        fontSize: 12
    },
    button: {
        marginTop: 10,
        backgroundColor: "#5865F2",
        padding: 10,
        borderRadius: 4,
        alignItems: "center"
    },
    buttonText: {
        color: "#fff",
        fontWeight: "bold"
    },
    closeButton: {
        marginTop: 10,
        padding: 10,
        alignItems: "center"
    },
    closeText: {
        color: "#aaa"
    }
});

export default function ActivityModal({ userId, onClose }: { userId: string, onClose: () => void }) {
    const activityData = getRawActivity(userId);

    const handleCopy = () => {
        Clipboard.setString(activityData);
    };

    return (
        <Modal transparent={true} visible={true} onRequestClose={onClose}>
            <View style={styles.container}>
                <View style={styles.content}>
                    <Text style={styles.header}>User Activity Data</Text>
                    <ScrollView style={styles.codeBlock}>
                        <Text style={styles.code}>{activityData}</Text>
                    </ScrollView>

                    <TouchableOpacity style={styles.button} onPress={handleCopy}>
                        <Text style={styles.buttonText}>Copy to Clipboard</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                        <Text style={styles.closeText}>Close</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
}
