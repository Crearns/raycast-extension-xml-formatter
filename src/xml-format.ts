import { Clipboard, showToast, Toast } from "@raycast/api";
import formatter from "xml-formatter";
import { update } from "./util/clipboard";

export default async function XMLFormat() {
  try {
    const text = await Clipboard.readText();

    if (!text) {
      showToast({
        style: Toast.Style.Failure,
        title: "Error",
        message: "Please enter some text to encode",
      });
      return;
    }

    const pretty = formatter(text, {
      indentation: "  ",
      collapseContent: false,
    });

    await update(pretty);
    showToast({
      style: Toast.Style.Success,
      title: "Success",
      message: "Format xml copied to clipboard",
    });
  } catch (error) {
    showToast({
      style: Toast.Style.Failure,
      title: "Error",
      message: "Failed to xml text",
    });
  }
}
