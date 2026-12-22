// Enclose all box-drawing characters with a custom span which we can scale
// these characters in a way to visually look nice with a long line height.
//
// See also: conf.py "newunicodechar"
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.highlight pre').forEach((pre) => {
        pre.innerHTML = pre.innerHTML.replace(
            /[│├└─]/g,
            '<span class="box">$&</span>',
        );
    });
});
