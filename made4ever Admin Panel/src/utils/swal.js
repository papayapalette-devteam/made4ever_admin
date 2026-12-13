import Swal from "sweetalert2";

export const baseConfig = {
  width: "430px",
  padding: "1.1rem 1.4rem 1.15rem",
  color: "#1f1416",
  backdrop: "rgba(31, 20, 22, 0.45)",
  confirmButtonColor: "#7c1324",
  cancelButtonColor: "#ffffff",
  buttonsStyling: true,
  customClass: {
    popup: "meet-swal-popup",
    icon: "scale-[0.65] !my-0 !-mt-1",
    title:
      "text-xl sm:text-2xl font-bold text-[#1f1416] !pt-0 !pb-0 !leading-tight",
    htmlContainer:
      "text-xs sm:text-sm font-normal text-[#5c4a4d] !mt-1.5 !mb-0 !leading-snug",
    actions: "!mt-3.5 gap-2.5",
    confirmButton:
      "rounded-full px-6 py-2 text-xs font-semibold tracking-wide shadow-sm !bg-[#7c1324] !text-white",
    cancelButton:
      "rounded-full px-5 py-2 text-xs font-semibold tracking-wide !bg-white !text-[#4b3b3e] !border !border-[#dfc4c9]",
  },
};

export const showSuccessSwal = ({
  title = "Success!",
  text = "",
  confirmButtonText = "Continue",
} = {}) => {
  return Swal.fire({
    ...baseConfig,
    icon: "success",
    iconColor: "#9b1c31",
    title,
    text,
    confirmButtonText,
  });
};

export const showErrorSwal = ({
  title = "Something went wrong",
  text = "Please try again.",
  confirmButtonText = "OK",
} = {}) => {
  return Swal.fire({
    ...baseConfig,
    icon: "error",
    iconColor: "#9b1c31",
    title,
    text,
    confirmButtonText,
  });
};

export const showConfirmSwal = ({
  title = "Are you sure?",
  text = "Please confirm to proceed.",
  confirmButtonText = "Yes, Confirm",
  cancelButtonText = "Cancel",
} = {}) => {
  return Swal.fire({
    ...baseConfig,
    icon: "question",
    iconColor: "#c5933a",
    title,
    text,
    showCancelButton: true,
    reverseButtons: true,
    confirmButtonText,
    cancelButtonText,
  });
};

if (!Swal.__meetPatched) {
  const originalFire = Swal.fire.bind(Swal);
  Swal.fire = (arg1, arg2, arg3) => {
    if (typeof arg1 === "string") {
      return originalFire({
        ...baseConfig,
        title: arg1,
        text: arg2,
        icon: arg3,
        iconColor: arg3 === "question" ? "#c5933a" : "#9b1c31",
      });
    }
    return originalFire({
      ...baseConfig,
      iconColor: arg1?.icon === "question" ? "#c5933a" : "#9b1c31",
      ...arg1,
      customClass: {
        ...baseConfig.customClass,
        ...(arg1?.customClass || {}),
      },
    });
  };
  Swal.__meetPatched = true;
}
