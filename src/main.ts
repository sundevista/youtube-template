import { Notice, Plugin } from 'obsidian';
import { InsertTemplateModal } from './modals/insert-template';
import { DEFAULT_SETTINGS, YouTubeTemplatePluginSettings, YouTubeTemplatePluginSettingsTab } from './settings';
import { insertTemplate } from './actions/insert-action';

export default class YoutubeTemplatePlugin extends Plugin {
	settings: YouTubeTemplatePluginSettings;

	async onload() {
		await this.loadSettings();
		this.addSettingTab(new YouTubeTemplatePluginSettingsTab(this.app, this));

		this.addCommand({
			id: 'youtube-insert-template',
			name: 'Insert template',
			callback: () => {
				new InsertTemplateModal(this.app, this).open();
			},
		});
		this.addCommand({
			id: 'youtube-insert-template-from-clipboard',
			name: 'Insert template with URL from your clipboard',
			callback: async () => {
				try {
					await insertTemplate(await navigator.clipboard.readText(), this.app, this);
				} catch (error) {
					if (this.settings.debugMode) console.error(error, error?.message);
					new Notice(`Unexpected error: ${error?.message ?? error}`);
				}
			},
		});
	}

	onunload() {}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}
