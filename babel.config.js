module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
    plugins: [
      // ⚠️ يجب أن يكون هذا السطر آخر عنصر في المصفوفة
      "react-native-worklets/plugin",
    ],
  };
};