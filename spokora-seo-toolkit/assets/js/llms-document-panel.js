(function (wp) {
	'use strict';
	if (!wp.plugins || !wp.editPost || !wp.element || !wp.data || !wp.components || !window.spokoraLlmsPanel) {
		return;
	}

	var el = wp.element.createElement;
	var PluginDocumentSettingPanel = wp.editPost.PluginDocumentSettingPanel;
	var CheckboxControl = wp.components.CheckboxControl;
	var useSelect = wp.data.useSelect;
	var useDispatch = wp.data.useDispatch;
	var i18n = window.spokoraLlmsPanel.i18n || {};

	function isOn(value) {
		return value === '1' || value === 1 || value === true;
	}

	function Panel() {
		var meta = useSelect(function (select) {
			return select('core/editor').getEditedPostAttribute('meta') || {};
		}, []);
		var editPost = useDispatch('core/editor').editPost;
		var isPublic = isOn(meta._spokora_llms_public);
		var include = isPublic || isOn(meta._spokora_llms_include);

		function setMeta(next) {
			editPost({ meta: next });
		}

		return el(
			PluginDocumentSettingPanel,
			{
				name: 'spokora-llms-document',
				title: i18n.title || 'AI / LLM documentation',
				className: 'spokora-llms-document-panel',
			},
			el(CheckboxControl, {
				label: i18n.publicLabel || 'Public AI document',
				checked: isPublic,
				onChange: function (checked) {
					setMeta({
						_spokora_llms_public: checked ? '1' : '0',
						_spokora_llms_include: checked ? '1' : meta._spokora_llms_include || '0',
					});
				},
			}),
			el(CheckboxControl, {
				label: i18n.includeLabel || 'Include in llms hub index',
				checked: include,
				disabled: isPublic,
				onChange: function (checked) {
					setMeta({
						_spokora_llms_include: checked ? '1' : '0',
					});
				},
			})
		);
	}

	wp.plugins.registerPlugin('spokora-llms-document', { render: Panel });
})(window.wp);
