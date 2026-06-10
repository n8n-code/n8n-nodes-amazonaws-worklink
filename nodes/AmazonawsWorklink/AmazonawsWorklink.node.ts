import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AmazonawsWorklink implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Amazonaws Worklink',
		name: 'N8nDevAmazonawsWorklink',
		icon: { light: 'file:./amazonaws-worklink.png', dark: 'file:./amazonaws-worklink.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Amazon WorkLink provides secure mobile access to internal websites and web apps.',
		defaults: { name: 'Amazonaws Worklink' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevAmazonawsWorklinkApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
		],
	};
}
