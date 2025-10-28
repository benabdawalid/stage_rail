/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { StatusBarField } from "@web/views/fields/statusbar/statusbar_field";
import { onMounted, onPatched } from "@odoo/owl";


const STAGE_RAIL_MODELS = [
    'crm.lead',
    'project.task',
    'sale.order',
    'purchase.order',
];


function shouldUseStageRail(resModel, options) {
    return STAGE_RAIL_MODELS.includes(resModel);
}


patch(StatusBarField.prototype, {
    setup() {
        super.setup();

        const resModel = this.props.record.resModel;
        this.useStageRail = shouldUseStageRail(resModel, this.props.options || {});

        if (this.useStageRail) {
            onMounted(() => this.addStageRailClasses());
            onPatched(() => this.addStageRailClasses());
        }
    },

    addStageRailClasses() {
        if (!this.rootRef.el) return;

        const root = this.rootRef.el;

        root.classList.add('o_stage_rail_enabled');

        const buttons = root.querySelectorAll('.o_arrow_button:not(.dropdown-toggle)');
        const allItems = this.getAllItems();
        const currentIndex = allItems.findIndex(item => item.isSelected);

        buttons.forEach((button, index) => {
            button.classList.remove('o_stage_rail_previous', 'o_stage_rail_current', 'o_stage_rail_next');

            const reversedIndex = buttons.length - 1 - index;

            if (reversedIndex === currentIndex - 1) {
                button.classList.add('o_stage_rail_previous');
            } else if (reversedIndex === currentIndex) {
                button.classList.add('o_stage_rail_current');
            } else if (reversedIndex === currentIndex + 1) {
                button.classList.add('o_stage_rail_next');
            }
        });
    }
});
