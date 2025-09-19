//data array
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Header from "../components/Header";
import Footer from "../components/Footer";

const medicines = [
  {
    id: "1",
    name: "Amoxicillin",
    price: "$199.99",
    star: "4.9",
    description:
      "Used to treat infections such as respiratory tract infections, ear infections...",
    image: require("../assets/anh04.png"),
  },
  {
    id: "2",
    name: "Paracetamol",
    price: "$199.99",
    star: "4.9",
    description:
      "Used to alleviate mild to moderate pain such as headaches, toothaches...",
    image: require("../assets/anh05.png"),
  },
  {
    id: "3",
    name: "Ibuprotein",
    price: "$199.99",
    star: "4.9",
    description:
      "Used to treat infections such as respiratory tract infections, ear infections...",
    image: require("../assets/anh07.png"),
  },
  {
    id: "4",
    name: "Antifungal",
    price: "$199.99",
    star: "4.9",
    description:
      "Used to alleviate mild to moderate pain such as headaches, toothaches...",
    image: require("../assets/anh08.png"),
  },
  {
    id: "5",
    name: "Antifungal",
    price: "$199.99",
    star: "4.9",
    description:
      "Used to alleviate mild to moderate pain such as headaches, toothaches...",
    image: require("../assets/anh08.png"),
  },
  {
    id: "6",
    name: "Antifungal",
    price: "$199.99",
    star: "4.9",
    description:
      "Used to alleviate mild to moderate pain such as headaches, toothaches...",
    image: require("../assets/anh08.png"),
  },
];

function Screen_01() {
  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Image source={item.image} style={styles.image} />
      <Text style={styles.name}>{item.name}</Text>

      <View style={styles.starContainer}>
        <Text style={styles.price}>{item.price}</Text>
        <Text style={styles.star}>{item.star}</Text>
      </View>
      <Text style={styles.desc}>{item.description}</Text>
      <TouchableOpacity style={styles.more}>Read More+</TouchableOpacity>
    </View>
  );
  return (
    <View style={styles.safeArea}>
      <View style={styles.container}>
        <Header />
        <View style={styles.titleSection}>
          <View style={styles.subtitleContainer}>
            <Text style={styles.greeting}>helo User</Text>
            <Text style={styles.subtitle}>Screen_01 array</Text>
          </View>
          <TouchableOpacity style={styles.seeAll}>See All</TouchableOpacity>
        </View>
        <ScrollView style={styles.scrollView}>
          <FlatList
            data={medicines}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            numColumns={2}
            contentContainerStyle={styles.flatListContainer}
          />
        </ScrollView>
        <Footer />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  titleSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 15,
  },
  subtitleContainer: {
    flex: 1,
    marginRight: 10,
  },
  greeting: {
    color: "#00b7ff",
    fontSize: 20,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 14,
    color: "#444",
  },
  seeAll: {
    color: "#00b7ff",
    fontSize: 18,
    fontWeight: "bold",
  },
  scrollView: {
    flex: 1,
  },
  flatListContainer: {},

  // render
  item: {
    flex: 1,
    margin: 6,
    padding: 10,
    borderRadius: 10,
    backgroundColor: "#f5f5f5",
    alignItems: "flex-start",
  },
  image: {
    width: 200,
    height: 100,
    borderRadius: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
  starContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    paddingHorizontal: 5,
    marginTop: 5,
  },
  price: {
    fontSize: 16,
    color: "#00b7ff",
  },
  star: {
    fontSize: 16,
    color: "#ddd384",
  },
  desc: {
    fontSize: 12,
    color: "#444",
    marginVertical: 5,
  },
  more: {
    fontSize: 16,
    color: "#00b7ff",
  },
});

export default Screen_01;
