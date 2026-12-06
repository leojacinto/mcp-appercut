import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '27a2b2e05b3842f294afc70e75ba04ac'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'd4168b8191714a87baeeace259408e3b'
                    }
                }
                composite: [
                    {
                        table: 'sys_hub_action_output'
                        id: '0556b9603bc15bd0cedd7ea693e45ad0'
                        key: {
                            model: 'f456b9603bc15bd0cedd7ea693e45a60'
                            element: '__action_status__'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0956b9603bc15bd0cedd7ea693e45ae2'
                        key: {
                            name: 'var__m_sys_hub_action_output_f456b9603bc15bd0cedd7ea693e45a60'
                            element: '__action_status__'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_hub_action_input'
                        id: '14b9593829764c96a7d0b4817d8c4d78'
                        key: {
                            model: '71602d014b3c43e68b8c8e69401ca049'
                            element: 'message'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '1556f9603bc15bd0cedd7ea693e45a01'
                        key: {
                            id: 'f456b9603bc15bd0cedd7ea693e45a60'
                            table: 'var__m_sys_hub_action_output_f456b9603bc15bd0cedd7ea693e45a60'
                            field: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '16b752ebff724cdda9c382a09bcc8016'
                        key: {
                            name: 'var__m_sys_hub_action_output_71602d014b3c43e68b8c8e69401ca049'
                            element: 'message'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '21d3845399f24bb882b74c30e9651ec3'
                        key: {
                            id: '71602d014b3c43e68b8c8e69401ca049'
                            table: 'var__m_sys_hub_action_output_71602d014b3c43e68b8c8e69401ca049'
                            field: 'message'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: '23260ef587b34afb86b391d6642bb6aa'
                        key: {
                            model: '71602d014b3c43e68b8c8e69401ca049'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_output'
                        id: '246db9e03b055bd0cedd7ea693e45abb'
                        key: {
                            model: '686db9e03b055bd0cedd7ea693e45ab2'
                            element: 'message'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3056b9603bc15bd0cedd7ea693e45a97'
                        key: {
                            name: 'var__m_sys_hub_action_input_f456b9603bc15bd0cedd7ea693e45a60'
                            element: 'message'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: '33659be308ef40d39a470353c376d0f6'
                        key: {
                            model: '71602d014b3c43e68b8c8e69401ca049'
                            element: 'message'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4156b9603bc15bd0cedd7ea693e45ace'
                        key: {
                            name: 'var__m_sys_hub_action_output_f456b9603bc15bd0cedd7ea693e45a60'
                            element: 'message'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4156b9603bc15bd0cedd7ea693e45af7'
                        key: {
                            name: 'var__m_sys_hub_action_output_f456b9603bc15bd0cedd7ea693e45a60'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '45e1a31708cd427e83231ed899490ce5'
                        key: {
                            document_key: 'bffe9c795a6144d4b0c18b6a2c2b0747'
                            variable: '71aa7f6647032200b4fad7527c9a719b'
                        }
                    },
                    {
                        table: 'sys_hub_action_status_metadata'
                        id: '5956f9603bc15bd0cedd7ea693e45a04'
                        key: {
                            action_type_id: 'f456b9603bc15bd0cedd7ea693e45a60'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '5d56f9603bc15bd0cedd7ea693e45a00'
                        key: {
                            id: 'f456b9603bc15bd0cedd7ea693e45a60'
                            table: 'var__m_sys_hub_action_output_f456b9603bc15bd0cedd7ea693e45a60'
                            field: '__action_status__'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_output'
                        id: '5e8f279f06ee40ca9e27178102b9ce26'
                        key: {
                            model: 'bffe9c795a6144d4b0c18b6a2c2b0747'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '686db9e03b055bd0cedd7ea693e45ad5'
                        key: {
                            name: 'var__m_sys_hub_step_ext_output_686db9e03b055bd0cedd7ea693e45ab2'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: '6d171a6432de45cb896fc6166716982d'
                        key: {
                            model: '71602d014b3c43e68b8c8e69401ca049'
                            element: '__dont_treat_as_error__'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '786df9e03b055bd0cedd7ea693e45a10'
                        key: {
                            document_key: 'f456b9603bc15bd0cedd7ea693e45a60'
                            variable: '0556b9603bc15bd0cedd7ea693e45ad0'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: '8556b9603bc15bd0cedd7ea693e45af1'
                        key: {
                            model: 'f456b9603bc15bd0cedd7ea693e45a60'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '880bd1e34e244cd199b2395287c758a9'
                        key: {
                            name: 'var__m_sys_hub_action_output_71602d014b3c43e68b8c8e69401ca049'
                            element: '__action_status__'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: '8d56b9603bc15bd0cedd7ea693e45ac6'
                        key: {
                            model: 'f456b9603bc15bd0cedd7ea693e45a60'
                            element: 'message'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '8f7aad7dbb6145aa87ff3ae70dce94e9'
                        key: {
                            id: '71602d014b3c43e68b8c8e69401ca049'
                            table: 'var__m_sys_hub_action_output_71602d014b3c43e68b8c8e69401ca049'
                            field: 'status'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '9556f9603bc15bd0cedd7ea693e45a00'
                        key: {
                            id: 'f456b9603bc15bd0cedd7ea693e45a60'
                            table: 'var__m_sys_hub_action_output_f456b9603bc15bd0cedd7ea693e45a60'
                            field: 'message'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9e6b790347b34565ab4cf39c73fa6a7b'
                        key: {
                            name: 'var__m_sys_hub_action_output_71602d014b3c43e68b8c8e69401ca049'
                            element: '__dont_treat_as_error__'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a00b81693df642ba8c0aa4f0c7da6ef3'
                        key: {
                            name: 'var__m_sys_hub_action_input_71602d014b3c43e68b8c8e69401ca049'
                            element: 'message'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_output'
                        id: 'a20123d409914c3498aa68254d3949a5'
                        key: {
                            model: 'bffe9c795a6144d4b0c18b6a2c2b0747'
                            element: 'message'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a46db9e03b055bd0cedd7ea693e45ae2'
                        key: {
                            document_key: '686db9e03b055bd0cedd7ea693e45ab2'
                            variable: '71aa7f6647032200b4fad7527c9a719b'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a78370a356204b4490d0f4c0de8fc062'
                        key: {
                            name: 'var__m_sys_hub_action_output_71602d014b3c43e68b8c8e69401ca049'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_output'
                        id: 'a86db9e03b055bd0cedd7ea693e45ac4'
                        key: {
                            model: '686db9e03b055bd0cedd7ea693e45ab2'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c156b9603bc15bd0cedd7ea693e45aef'
                        key: {
                            name: 'var__m_sys_hub_action_output_f456b9603bc15bd0cedd7ea693e45a60'
                            element: '__dont_treat_as_error__'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: 'c956b9603bc15bd0cedd7ea693e45ae4'
                        key: {
                            model: 'f456b9603bc15bd0cedd7ea693e45a60'
                            element: '__dont_treat_as_error__'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: 'dd3fee2177494518adc35b99cf0aaa61'
                        key: {
                            model: '71602d014b3c43e68b8c8e69401ca049'
                            element: '__action_status__'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e46db9e03b055bd0cedd7ea693e45ac2'
                        key: {
                            name: 'var__m_sys_hub_step_ext_output_686db9e03b055bd0cedd7ea693e45ab2'
                            element: 'message'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f13a0d2b87324f2d8c5bf3096e3af051'
                        key: {
                            document_key: 'bffe9c795a6144d4b0c18b6a2c2b0747'
                            variable: '74315b04b3201300176b051a16a8dc2b'
                        }
                    },
                    {
                        table: 'sys_hub_action_input'
                        id: 'f856b9603bc15bd0cedd7ea693e45a67'
                        key: {
                            model: 'f456b9603bc15bd0cedd7ea693e45a60'
                            element: 'message'
                        }
                    },
                ]
            }
        }
    }
}
