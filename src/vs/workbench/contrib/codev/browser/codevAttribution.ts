/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { Disposable } from '../../../../base/common/lifecycle.js';
import { localize } from '../../../../nls.js';
import { IWorkbenchContribution, WorkbenchPhase, registerWorkbenchContribution2 } from '../../../common/contributions.js';
import { IStatusbarService, StatusbarAlignment } from '../../../services/statusbar/browser/statusbar.js';

/**
 * Shows the creator attribution in the status bar at the bottom of the workbench.
 */
export class CodevAttributionContribution extends Disposable implements IWorkbenchContribution {

	static readonly ID = 'workbench.contrib.codevAttribution';

	constructor(
		@IStatusbarService statusbarService: IStatusbarService
	) {
		super();

		const attribution = localize('codevAttribution', "Made By Anyel Gonzalez");
		this._register(statusbarService.addEntry({
			name: localize('codevAttributionName', "Creator"),
			text: attribution,
			ariaLabel: attribution,
			tooltip: attribution
		}, 'status.codev.attribution', StatusbarAlignment.RIGHT, 0));
	}
}

registerWorkbenchContribution2(CodevAttributionContribution.ID, CodevAttributionContribution, WorkbenchPhase.AfterRestored);
