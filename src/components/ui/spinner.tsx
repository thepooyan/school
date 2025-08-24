import { cn } from "@/lib/utils";

interface props {
  reverse?: boolean
}
const Spinner = ({reverse}:props) => {
  return (
    <div class="flex items-center justify-center  ">
      <div class={cn(
        "animate-spin rounded-full h-4 w-4 border-4 border-t-transparent border-black",
        reverse && "border-white border-t-black",
      )}></div>
    </div>
  );
};

export default Spinner;

