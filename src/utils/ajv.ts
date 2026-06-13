import AjvModule from "ajv";
import addFormatsModule from "ajv-formats";
import ajvErrorsModule from "ajv-errors";

const Ajv =
  (AjvModule as any).default ?? AjvModule;

const addFormats =
  (addFormatsModule as any).default ??
  addFormatsModule;

const ajvErrors =
  (ajvErrorsModule as any).default ??
  ajvErrorsModule;

const ajv = new Ajv({
  allErrors: true,
  removeAdditional: "failing",
  useDefaults: true,
  coerceTypes: true,
  strict: false,
});

addFormats(ajv);
ajvErrors(ajv);

export default ajv;