import { Component } from "react";
import { ScrollView, Text } from "react-native";
import { globalStyles } from "../styles/global";

export class meals extends Component {
  render() {
    return (
      <ScrollView style={globalStyles.container}>
        <Text style={globalStyles.title}> Meals </Text>
      </ScrollView>
    );
  }
}

export default meals;
