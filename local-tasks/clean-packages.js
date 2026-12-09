const 
  gulp = requireModule("gulp-with-help"),
  { rm } = require("yafs"),
  packageDir = require("./config").packageDir;

gulp.task("clean-packages", () => {
  return rm(packageDir);
});
