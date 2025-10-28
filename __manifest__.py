# -*- coding: utf-8 -*-
{
    'name': 'Stage Rail Widget',
    'version': '19.0.1.0.0',
    'category': 'Web',
    'summary': 'Reusable OWL component',
    'description': """
        Stage Rail Widget
    """,
    'depends': ['web', 'crm'],
    'assets': {
        'web.assets_backend': [
            'stage_rail/static/src/views/fields/stage_rail/stage_rail_field.js',
            'stage_rail/static/src/views/fields/stage_rail/stage_rail_field.scss',
        ],
    },
    'installable': True,
    'application': False
}
