import AppButton from "../../../components/ui/AppButton";

type Props = {
  onPress: () => void;
};

export default function SaveWordButton({
  onPress,
}: Props) {
  return (
    <AppButton
      title="⭐ Save to My Dictionary"
      onPress={onPress}
    />
  );
}