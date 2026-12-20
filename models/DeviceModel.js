const mongoose = require("mongoose");
const serverSettingsSchema = new mongoose.Schema(
  {
    serverControl: { type: String, default: "N" },
    weightMode: { type: String, default: "1" },
    fatMode: { type: String, default: "1" },
    analyzer: { type: String, default: "U" },
    useCowSnf: { type: String, default: "Y" },
    useBufSnf: { type: String, default: "Y" },
    clrBasedTable: { type: String, default: "N" },
    highFatAccept: { type: String, default: "Y" },
    lowFatAccept: { type: String, default: "Y" },
    dpuMemberList: { type: String, default: "N" },
    dpuRateTables: { type: String, default: "N" },
    dpuCollectionModeControl: { type: String, default: "Y" },
    autoTransfer: { type: String, default: "N" },
    autoShiftClose: { type: String, default: "N" },
    mixedMilk: { type: String, default: "N" },
    machineLock: { type: String, default: "N" },
    commissionType: { type: String, default: "N" },
    normalCommission: { type: String, default: "0.00" },
    specialCommission: { type: [String], default: [] },
  },
  { _id: false }
);
// const weighingScaleSettingsSchema = new mongoose.Schema(
//   {
//     baudRate: { type: Number, min: 1 },
//     dataBits: { type: Number, enum: [7, 8] },
//     parityBit: { type: String, enum: ["none", "even", "odd"] },
//     stopBit: { type: Number, enum: [1, 1.5, 2] },
//     autoTare: { type: Boolean },
//     tareCommand: { type: String },
//     accuracy: { type: Number, enum: [10, 100] },
//     selectedScale: { type: String },
//     autoConnect: { type: Boolean },
//   },
//   { _id: false }
// );
const weighingScaleSettingsSchema = new mongoose.Schema(
  {
    baudRate: { type: Number, default: 2400 },
    dataBits: { type: Number, default: 8 },
    parityBit: { type: String, default: "none" },
    stopBit: { type: Number, default: 1 },
    autoTare: { type: Boolean, default: true },
    tareCommand: { type: String, default: "T" },
    accuracy: { type: Number, default: 100 },
    selectedScale: { type: String, default: "" },
    autoConnect: { type: Boolean, default: false },
    // New fields to add:
    comPort: { type: String, default: "" },
    portIndex: { type: Number, default: null },
    bluetoothServiceClassId: { type: String, default: "" },
    vendorId: { type: Number, default: null },
    productId: { type: Number, default: null },
    portLabel: { type: String, default: "" },
  },
  { _id: false }
);
// const analyzerSettingsSchema = new mongoose.Schema(
//   {
//     baudRate: { type: Number, min: 1 },
//     dataBits: { type: Number, enum: [7, 8] },
//     parityBit: { type: String, enum: ["none", "even", "odd"] },
//     stopBit: { type: Number, enum: [1, 1.5, 2] },
//     selectedAnalyzer: { type: String },
//     autoConnect: { type: Boolean },
//   },
//   { _id: false }
// );
const analyzerSettingsSchema = new mongoose.Schema(
  {
    baudRate: { type: Number, default: 9600 },
    dataBits: { type: Number, default: 8 },
    parityBit: { type: String, default: "none" },
    stopBit: { type: Number, default: 1 },
    selectedAnalyzer: { type: String, default: "" },
    autoConnect: { type: Boolean, default: false },
    // New fields to add:
    comPort: { type: String, default: "" },
    portIndex: { type: Number, default: null },
    bluetoothServiceClassId: { type: String, default: "" },
    vendorId: { type: Number, default: null },
    productId: { type: Number, default: null },
    portLabel: { type: String, default: "" },
  },
  { _id: false }
);
// const bluetoothPrinterSettingsSchema = new mongoose.Schema(
//   {
//     autoConnect: { type: Boolean },
//     selectedPrinter: { type: String },
//   },
//   { _id: false }
// );
const bluetoothPrinterSettingsSchema = new mongoose.Schema(
  {
    autoConnect: {
      type: Boolean,
      default: true,
    },
    selectedPrinter: {
      type: String,
      default: "",
    },
    printerDeviceId: {
      type: String,
      default: "",
    },
    serviceUuid: {
      type: String,
      default: "",
    },
    receipt: {
      type: Boolean,
      default: true,
    },
    milkType: {
      type: Boolean,
      default: true,
    },
    fat: {
      type: Boolean,
      default: true,
    },
    snf: {
      type: Boolean,
      default: true,
    },
    clr: {
      type: Boolean,
      default: true,
    },
    water: {
      type: Boolean,
      default: true,
    },
    qty: {
      type: Boolean,
      default: true,
    },
    rate: {
      type: Boolean,
      default: true,
    },
    amount: {
      type: Boolean,
      default: true,
    },
    incentive: {
      type: Boolean,
      default: true,
    },
    totalAmount: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false }
);
const DeviceSchema = new mongoose.Schema(
  {
    deviceid: {
      type: String,
      required: true,
      unique: true,
    },
    dairyCode: {
      type: String,
      required: true,
      match: /^[A-Z]{3}$/,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      match: [/\S+@\S+\.\S+/, "Please use a valid email address"],
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    status: {
      type: String,
      default: "active",
    },
    role: {
      type: String,
      enum: ["device"],
      default: "device",
    },
    isDeviceRateTable: {
      fatBufTable: { type: Boolean, default: false },
      fatCowTable: { type: Boolean, default: false },

      snfBufTable: { type: Boolean, default: false },
      snfCowTable: { type: Boolean, default: false },

      clrBufTable: { type: Boolean, default: false },
      clrCowTable: { type: Boolean, default: false },
    },
    rateChartIds: {
      fatBufId: { type: Number, default: 0 },
      fatCowId: { type: Number, default: 0 },

      snfBufId: { type: Number, default: 0 },
      snfCowId: { type: Number, default: 0 },

      clrBufId: { type: Number, default: 0 },
      clrCowId: { type: Number, default: 0 },
    },
    effectiveDates: {
      fatBufEffectiveDate: { type: String, default: "" },
      fatCowEffectiveDate: { type: String, default: "" },

      snfBufEffectiveDate: { type: String, default: "" },
      snfCowEffectiveDate: { type: String, default: "" },

      clrBufEffectiveDate: { type: String, default: "" },
      clrCowEffectiveDate: { type: String, default: "" },
    },
    serverSettings: { type: serverSettingsSchema, default: {} },
    weighingScaleSettings: {
      type: weighingScaleSettingsSchema,
      default: () => ({}),
    },
    analyzerSettings: {
      type: analyzerSettingsSchema,
      default: () => ({}),
    },
    bluetoothPrinterSettings: {
      type: bluetoothPrinterSettingsSchema,
      default: () => ({}),
    },
    fatCowTable: [
      {
        FAT: { type: Number, required: true },
        RATE: { type: Number, required: true },
      },
    ],
    fatBufTable: [
      {
        FAT: { type: Number, required: true },
        RATE: { type: Number, required: true },
      },
    ],
    snfCowTable: { type: mongoose.Schema.Types.Mixed, default: () => ({}) },
    snfBufTable: { type: mongoose.Schema.Types.Mixed, default: () => ({}) },

    clrCowTable: { type: mongoose.Schema.Types.Mixed, default: () => ({}) },
    clrBufTable: { type: mongoose.Schema.Types.Mixed, default: () => ({}) },

    members: [
      {
        CODE: Number,
        MILKTYPE: String,
        COMMISSIONTYPE: String,
        MEMBERNAME: String,
        CONTACTNO: String,
        STATUS: String,
        createdOn: { type: Date, default: Date.now },
      },
    ],
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    minimize: false, // 🔑 ensures empty objects like {} are saved
  }
);

module.exports = mongoose.model("Device", DeviceSchema, "devicesList");
