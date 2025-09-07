

$('.pop a').click(function (e) {
 e.preventDefault();
$('.pop').addClass('popnomore')
 });



ClosePop = function () {
    $('#smiley').popover('hide');
}

var elem = '<button data-toggle="clickover" class="btn" onclick="ClosePop();"><i class="icon-off"></i></button>';



$('#smiley').popover({
    animation: true,
    content: elem,
    html: true
});











document.write("<br>");
