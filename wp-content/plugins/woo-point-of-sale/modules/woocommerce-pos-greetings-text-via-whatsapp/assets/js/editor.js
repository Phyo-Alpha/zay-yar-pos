"use strict";

(function () {

    QTags.addButton('wkpossrgw_bold', 'Bold', '<strong>', '</strong>', 'Bold', 'Bold Character', 1);

    QTags.addButton('wkpossrgw_italicise', 'Italic', '<em>', '</em>', 'Italic', 'Italic Tag', 2);

    QTags.addButton('wkpossrgw_strikethrough', 'Strikethrough', '<del>', '</del>', 'Strikethrough', 'Deleted Tag', 3);

    QTags.addButton('wkpossrgw_monospace', 'Monospace', '<tt>', '</tt>', 'Monospace', 'TypeScripted tag', 4);

    QTags.addButton('wkpossrgw_linebreak', 'Linebreak', '<br/>', '', 'Linebreak', 'LineBreak tag', 5);

    tinymce.PluginManager.add('wk_monospace', function (editor) {

        editor.addButton('wk_monospace', {
            type: 'button',

            text: 'Monospace',

            icon: 'code',

            onclick: function () {

                var content = tinyMCE.activeEditor.selection.getContent();

                editor.insertContent('<tt>' + content + '</tt>');

            }

        });

    });

})();

