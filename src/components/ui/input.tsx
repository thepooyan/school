import { setValidationEvent } from "@/lib/validation/validator";
import clsx from "clsx";
import { Accessor, JSX, onMount, Setter } from "solid-js";

interface props {
  bind?: [Accessor<any>, Setter<any>],
  validate?: string
  errorClass?: string
  noErrorEmit?: boolean
  validationEvent?: "blur" | "keyup"
  onValidationChange?: (isValid: boolean) => void
}
const Input = ( props :JSX.InputHTMLAttributes<HTMLInputElement> & props) => {

  const setBind = () => {
    let bind = props.bind
    if (bind === undefined) return 
    return {
      onkeyup: (e:{currentTarget: HTMLInputElement}) => bind[1](e.currentTarget.value),
      value: bind[0]()
    }
  }

  const errorClass = props.errorClass ? {'data-errorclass': props.errorClass} : {}
  const dataValidate = props.validate ? {'data-validate': props.validate} : {}
  let innerRef!:HTMLInputElement

  props.validate && onMount(() => {
    setValidationEvent(innerRef, {event: props.validationEvent || "keyup", onValidationChange: (isValid) => {
      if (props.onValidationChange)
        props.onValidationChange(isValid)
    }})
  })


  return (
    <>
      <input
        ref={(ref) => {innerRef = ref; props.ref = ref}}
        {...props}
        class={clsx(
          "p-2 w-full border-1 border-zinc-300 rounded-md bg-transparent min-h-10 placeholder-zinc-400 " +
          props.class,
        )}
        {...setBind()}
        {...errorClass}
        {...dataValidate}
      />
      {props.validate && !props.noErrorEmit && <div class="validation-error text-red-500 text-sm pr-2 mt-1"></div>}
    </>
  );
};

export default Input;
