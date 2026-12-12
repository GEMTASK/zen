import { useState } from "react";
import { Button, Input, Menu, View } from "../../..";
import {
  BookmarkIcon,
  CalendarsIcon,
  HistoryIcon,
  HomeIcon,
  MenuIcon,
  PlusIcon,
  PanelLeftCloseIcon,
  PanelLeftOpenIcon,
} from "lucide-react";

export default function Browser({ args }: { args?: Record<string, string> }) {
  const [url, setUrl] = useState(args?.url ?? "https://react.dev");
  const [isLeftPanelOpen, setIsLeftPanelOpen] = useState(false);

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();

      setUrl((event.target as HTMLInputElement).value);
    }
  };

  return (
    <View flex horizontal>
      {isLeftPanelOpen && (
        <View border="right" style={{ width: 256 }}>
          <View horizontal padding="8px" border="bottom" align="middle justify" fillColor="$panel">
            <Button hover rounded icon={MenuIcon} style={{ minHeight: 32, padding: "8px 10px" }} />
            <View horizontal fillColor="$panel">
              <Button hover rounded icon={CalendarsIcon} style={{ minHeight: 32, padding: "8px 10px" }} />
              <Button active rounded icon={BookmarkIcon} style={{ minHeight: 32, padding: "8px 10px" }} />
              <Button hover rounded icon={HistoryIcon} style={{ minHeight: 32, padding: "8px 10px" }} />
            </View>
            <Button hover rounded icon={PlusIcon} style={{ minHeight: 32, padding: "8px 10px" }} />
          </View>
          <View padding="8px 0px">
            <Menu.Item icon={BookmarkIcon} title="React | Web and Native UI" />
          </View>
        </View>
      )}
      <View flex>
        <View
          horizontal
          border="bottom"
          padding="8px"
          spacing="8px"
          align="middle left"
          fillColor="$panel"
          style={{ paddingRight: 16 }}
        >
          <View horizontal>
            <Button
              hover
              rounded
              active={isLeftPanelOpen}
              icon={isLeftPanelOpen ? PanelLeftCloseIcon : PanelLeftOpenIcon}
              style={{ minHeight: 32 }}
              onClick={() => setIsLeftPanelOpen((isLeftPanelOpen) => !isLeftPanelOpen)}
            />
            <Button hover rounded icon={HomeIcon} style={{ minHeight: 32 }} />
          </View>
          <Input flex border rounded value={url} fillColor="$content" onKeyDown={handleInputKeyDown} />
        </View>
        <View flex as="iframe" src={url} />
      </View>
    </View>
  );
}
